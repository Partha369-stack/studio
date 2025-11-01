import { db, admin } from "@/lib/firebase/admin";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, location, ipAddress } = await req.json();

    if (!name || !location || !ipAddress) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const machinesRef = db.ref('machines');
    const newMachineRef = machinesRef.push();
    const machineId = newMachineRef.key;

    if (!machineId) {
      throw new Error("Failed to generate a unique machine ID.");
    }

    const machineData = {
      id: machineId,
      name,
      location,
      ipAddress,
      createdAt: admin.database.ServerValue.TIMESTAMP,
      status: "offline",
    };

    // Save machine metadata to RTDB
    await newMachineRef.set(machineData);

    // Set up the control node for the ESP32
    await db.ref(`machine-control/${machineId}`).set({
      command: "none",
      status: "offline",
      last_ping: 0,
      last_action: 0
    });
    
    const esp32Code = generateESP32Code(machineId);

    return NextResponse.json({ success: true, machineId: machineId, esp32_code: esp32Code }, { status: 201 });
  } catch (error: any) {
    console.error("Error creating machine:", error);
    return NextResponse.json(
        { success: false, error: "Failed to generate machine configuration.", details: error.message }, 
        { status: 500 }
    );
  }
}

const generateESP32Code = (machineId: string) => {
  const databaseUrl = "https://studio-8053763752-7fcc7-default-rtdb.asia-southeast1.firebasedatabase.app/";
  return `
// =================================================================
// BLACK BOX - Vending Machine ESP32 Firmware (v2.0)
// Machine ID: ${machineId}
//
// This firmware connects to Firebase Realtime Database to listen for
// commands and report status updates.
//
// Required Libraries:
// - Firebase ESP Client by Mobizt
//   (Install from Arduino Library Manager)
// =================================================================

#include <WiFi.h>
#include <Firebase_ESP_Client.h>

// --- Provide credentials ---
#define WIFI_SSID "YOUR_WIFI_SSID"
#define WIFI_PASSWORD "YOUR_WIFI_PASSWORD"
#define FIREBASE_URL "${databaseUrl}"
#define MACHINE_ID "${machineId}"

// --- Firebase Objects ---
FirebaseData stream;
FirebaseData fbdo;
FirebaseAuth auth;
FirebaseConfig config;

// --- GPIO Pin for Dispensing ---
#define DISPENSE_PIN 2 // Example GPIO pin, change as needed

volatile bool dataChanged = false;

void streamCallback(StreamData data) {
  Serial.println("Stream data changed...");
  Serial.print("Stream path: ");
  Serial.println(data.streamPath());
  Serial.print("Data type: ");
  Serial.println(data.dataType());
  
  if (data.dataType() == "string") {
    String command = data.stringData();
    Serial.print("Command received: ");
    Serial.println(command);
    if (command == "dispense") {
      dataChanged = true;
    }
  }
}

void streamTimeoutCallback(bool timeout) {
  if (timeout) {
    Serial.println("Stream timeout, restarting stream...");
  }
}

void setup() {
  Serial.begin(115200);
  pinMode(DISPENSE_PIN, OUTPUT);
  digitalWrite(DISPENSE_PIN, LOW);

  // --- Connect to WiFi ---
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    Serial.print(".");
    delay(500);
  }
  Serial.println();
  Serial.print("Connected with IP: ");
  Serial.println(WiFi.localIP());

  // --- Initialize Firebase ---
  config.database_url = FIREBASE_URL;
  config.signer.test_mode = true; // Use anonymous auth for simplicity
  
  Firebase.begin(&config, &auth);
  Firebase.reconnectWiFi(true);

  // --- Listen for commands ---
  String path = String("machine-control/") + MACHINE_ID + "/command";
  if (!Firebase.RTDB.beginStream(&stream, path.c_str())) {
    Serial.println("------------------------------------");
    Serial.println("Can't begin stream... Reason: " + stream.errorReason());
    Serial.println("------------------------------------");
  }

  Firebase.RTDB.setStreamCallback(&stream, streamCallback, streamTimeoutCallback);
  
  Serial.println("Listening for commands...");
}

unsigned long lastHeartbeat = 0;

void loop() {
  if (dataChanged) {
    dataChanged = false;
    handleDispense();
  }

  // Send heartbeat every 10 seconds
  if (millis() - lastHeartbeat > 10000) {
    lastHeartbeat = millis();
    sendHeartbeat();
  }
}

void handleDispense() {
  Serial.println("Dispensing Item...");

  // 1. Trigger motor/servo
  digitalWrite(DISPENSE_PIN, HIGH);
  delay(1000); // Keep motor on for 1 second (adjust as needed)
  digitalWrite(DISPENSE_PIN, LOW);

  // 2. Update status in Firebase
  String statusPath = String("machine-control/") + MACHINE_ID + "/status";
  String lastActionPath = String("machine-control/") + MACHINE_ID + "/last_action";
  String commandPath = String("machine-control/") + MACHINE_ID + "/command";

  if (Firebase.RTDB.setString(&fbdo, statusPath.c_str(), "dispensed")) {
    Serial.println("Status updated to 'dispensed'");
  } else {
    Serial.println("Failed to update status: " + fbdo.errorReason());
  }

  if (Firebase.RTDB.setTimestamp(&fbdo, lastActionPath.c_str())) {
     Serial.println("Timestamp updated");
  }

  // 3. Reset command
  if (Firebase.RTDB.setString(&fbdo, commandPath.c_str(), "none")) {
    Serial.println("Command reset to 'none'");
  }
}

void sendHeartbeat() {
  String path = String("machine-control/") + MACHINE_ID + "/last_ping";
  if(Firebase.RTDB.setTimestamp(&fbdo, path.c_str())){
    Serial.println("Heartbeat sent at " + String(millis()));
    
    // Also update status to active if it wasn't already
    String statusPath = String("machine-control/") + MACHINE_ID + "/status";
    Firebase.RTDB.setString(&fbdo, statusPath.c_str(), "active");
    
  } else {
    Serial.println("Failed to send heartbeat: " + fbdo.errorReason());
  }
}
`;
}
