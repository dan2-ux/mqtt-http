# MQTT-Based IoT Data Pipeline

This project demonstrates a compact IoT LAN system that transmits data across multiple layers. It leverages the MQTT protocol to establish real-time, two-way communication between an ESP32 microcontroller and a Raspberry Pi 5 over TCP/IP. The sensor data is then displayed on a React.js frontend through the HTTP protocol.

## Software Requirements
#### 1. For Raspberry Pi 5

Operating System: Linux-based OS (e.g., Raspberry Pi OS, Ubuntu Server)

Go (Golang): For building the server that handles MQTT data and serves HTTP requests

SQLite: Lightweight database for storing sensor readings

MQTT Broker (optional if not using external): e.g., Mosquitto, for handling MQTT messaging between ESP32 and Pi

Node.js & npm: Required to run React.js frontend and build scripts

HTTP Server / API Framework: Go’s built-in net/http or a lightweight framework like Gin

#### 2. For ESP32

Arduino IDE or PlatformIO: To program ESP32

ESP32 Libraries:

WiFi.h (for connecting to LAN/WiFi)

PubSubClient.h (for MQTT communication)

Sensor-specific libraries (e.g., DHT, Ultrasonic)

#### 3. For React.js Frontend

Node.js & npm/yarn: To run the development server and manage packages

React.js: Frontend framework

Fetch API: For HTTP requests to the Go server


#### 4. Other Tools

VS Code: For coding ESP32, Go, and React.js

Postman: To test HTTP APIs

Git: Version control

## Hardware Requirements
- Esp32
- Sensors: DHT22, Ultrasonic Distance Sensor.
- Raspberry Pi5.

## Workflow

#### Raspberry Pi 5 (Linux-based):
- Hosts both the server and API.

- A Golang-based server acts as a buffer, continuously retrieving MQTT data from the ESP32 and serving it to the React.js frontend.

- SQLite is used for persistent storage of sensor data.

#### ESP32 Microcontroller:

- Connected to distance, temperature, and humidity sensors.

- Sensor readings are collected and sent to the database.

- A connected LED can be controlled remotely via the system.

#### React.js Web Application

- Connects to the Go server via HTTP to display sensor data and control device values.

This setup enables seamless real-time monitoring and control of IoT devices within a LAN environment.

## Guidance for running this repository
First you need to create the SQLite database, you can do that by executing the following command:
<pre>
  python data.py
</pre>
Before run the server make sure you run the code for esp32 using AruidnoIDE 
<pre>
  go run main.go #to run the go server
</pre>

Then for the Web Application.
<pre>
  npm start
</pre>
