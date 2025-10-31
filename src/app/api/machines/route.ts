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
const char* backend_url = "https://your-backend-url.com/api/updates"; // Replace with your actual backend endpoint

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
    http.begin(backend_url);
    http.addHeader("Content-Type", "application/json");

    StaticJsonDocument<200> doc;
    doc["machine_id"] = machine_id;
    doc["status"] = status;
    doc["timestamp"] = millis();

    String requestBody;
    serializeJson(doc, requestBody);

    int httpResponseCode = http.POST(requestBody);

    if (httpResponseCode > 0) {
      String response = http.getString();
      Serial.print("HTTP Response code: ");
      Serial.println(httpResponseCode);
      Serial.print("Response: ");
      Serial.println(response);
    } else {
      Serial.print("Error on sending POST: ");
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
    const { name, location, esp32_ip } = await request.json();

    if (!name || !location || !esp32_ip) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const machinesRef = adminDB.collection('machines');
    
    // Get current machine count to generate a new ID
    const snapshot = await machinesRef.get();
    const count = snapshot.size;
    const newMachineId = `VM-${String(count + 1).padStart(3, '0')}`;

    const newMachine = {
      machine_id: newMachineId,
      name,
      location,
      esp32_ip,
      status: 'offline', // Default status
      createdAt: FieldValue.serverTimestamp(),
    };

    // Save the new machine to Firestore
    await machinesRef.doc(newMachineId).set(newMachine);

    // Generate the ESP32 code
    const esp32Code = generateESP32Code(newMachineId, esp32_ip);

    return NextResponse.json({
      success: true,
      machine_id: newMachineId,
      esp32_code: esp32Code,
    });

  } catch (error: any) {
    console.error('Error adding machine:', error);
    return NextResponse.json({ success: false, error: 'Failed to add machine' }, { status: 500 });
  }
}
