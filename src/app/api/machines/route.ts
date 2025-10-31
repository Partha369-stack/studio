'use server';

import { NextResponse } from 'next/server';
import { adminDB } from '@/lib/firebase/admin';
import { FieldValue } from 'firebase-admin/firestore';

// Helper function to generate ESP32 code
const generateESP32Code = (machineId: string, ipAddress: string) => {
  return `
// =================================================================
// BLACK BOX - Vending Machine ESP32 Firmware
// Machine ID: ${machineId}
// IP Address: ${ipAddress}
//
// This code is a template for connecting your ESP32 to the Black Box
// backend. You will need to add your specific logic for handling
// sensors, motors, and payments.
// =================================================================

#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

// --- WiFi Credentials ---
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

// --- Machine Configuration ---
const char* machine_id = "${machineId}";
const char* static_ip = "${ipAddress}"; // This is for reference, network config may vary

// --- Backend Configuration ---
const char* backend_url = "https://studio-8053763752-81ec5-default-rtdb.asia-southeast1.firebasedatabase.app/"; // Replace with your actual backend endpoint

void setup() {
  Serial.begin(115200);
  Serial.println("Starting Black Box ESP32...");

  // --- Connect to WiFi ---
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(1000);
    Serial.println("Connecting to WiFi...");
  }
  Serial.println("Connected to WiFi");
  Serial.print("IP Address: ");
  Serial.println(WiFi.localIP());

  // --- Send a startup ping to the backend ---
  sendHeartbeat("online");
}

void loop() {
  // Main loop - check for commands, report status, etc.
  // Send a heartbeat every 5 minutes
  sendHeartbeat("online");
  delay(300000); // 5 minutes
}

void sendHeartbeat(const char* status) {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    
    // For Firebase Realtime Database, you need to append ".json" to your path
    String url = String(backend_url) + "machines/" + String(machine_id) + "/status.json";
    http.begin(url);
    http.addHeader("Content-Type", "application/json");

    // Firebase RTDB with PUT to update status
    String requestBody = "\"" + String(status) + "\"";

    int httpResponseCode = http.PUT(requestBody);

    if (httpResponseCode > 0) {
      String response = http.getString();
      Serial.print("HTTP Response code: ");
      Serial.println(httpResponseCode);
      Serial.print("Response: ");
      Serial.println(response);
    } else {
      Serial.print("Error on sending PUT: ");
      Serial.println(httpResponseCode);
    }

    http.end();
  } else {
    Serial.println("WiFi Disconnected. Cannot send heartbeat.");
  }
}
`;
};

export async function POST(request: Request) {
  try {
    const { name, location, ipAddress } = await request.json();

    if (!name || !location || !ipAddress) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const machinesRef = adminDB.collection('machines');
    
    // Get current machine count to generate a new ID
    const snapshot = await machinesRef.get();
    const count = snapshot.size;
    const newMachineId = `VM-${String(count + 1).padStart(3, '0')}`;

    const newMachine = {
      id: newMachineId,
      name,
      location,
      ipAddress,
      status: 'Offline', // Default status
      lastPing: 'Never',
      createdAt: FieldValue.serverTimestamp(),
    };

    // Save the new machine to Firestore
    await machinesRef.doc(newMachineId).set(newMachine);

    // Generate the ESP32 code
    const esp32Code = generateESP32Code(newMachineId, ipAddress);

    return NextResponse.json({
      success: true,
      machine: newMachine,
      esp32_code: esp32Code,
    });

  } catch (error: any) {
    console.error('Error adding machine:', error);
    return NextResponse.json({ success: false, error: 'Failed to add machine' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const machinesRef = adminDB.collection('machines');
    const snapshot = await machinesRef.orderBy('createdAt', 'asc').get();

    if (snapshot.empty) {
      return NextResponse.json({ success: true, machines: [] });
    }

    const machines: any[] = [];
    snapshot.forEach(doc => {
      machines.push({ id: doc.id, ...doc.data() });
    });

    return NextResponse.json({ success: true, machines });
  } catch (error: any) {
    console.error('Error fetching machines:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch machines' }, { status: 500 });
  }
}
