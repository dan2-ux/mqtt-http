#include <DHT.h>
#include <ArduinoJson.h>
#include <WiFi.h>
#include <PubSubClient.h>

#define led 0
#define DHTPIN 4
#define DHTTYPE DHT22
#define trig 5
#define echo 18

DHT dht(DHTPIN, DHTTYPE);

unsigned int delayTime1, delayTime2, delayTime3;

String jsonData = "[{\"id\": \1, \"temp\": \0, \"hum\": \0, \"distance\": \0}]";

float temp, hum, distance;
int id = 1;
String ledState = "off";

static const char* ssid = "ssid";
static const char* pass = "pass";
static const char* mqtt_server = "192.168.100.246";
static const char* topic = "topic/test";

WiFiClient esp32Client;
PubSubClient client(esp32Client);

void disAndSend(){
  StaticJsonDocument<200> json;
  deserializeJson (json, jsonData);
  json[0]["id"] = id;
  json[0]["temp"] = temp;
  json[0]["hum"] = hum;
  json[0]["distance"] = distance;

  serializeJson(json, jsonData);

  Serial.println("Data: " + jsonData);
}

void dhtSensor(){
  if (millis() - delayTime1 > 2000){
    delayTime1 = millis();
    temp = dht.readTemperature();
    hum = dht.readHumidity();
  }
}

void distanceSensor(){
  if (millis() - delayTime2 > 1000){
    delayTime2 = millis();
    digitalWrite(trig, LOW); delayMicroseconds(2);
    digitalWrite(trig, HIGH); delayMicroseconds(10);
    digitalWrite(trig, LOW); delayMicroseconds(30);

    float duration = pulseIn(echo, HIGH);

    distance = duration * 0.034 / 2;
  }
}

void checkConnection(){
   while (WiFi.status() != WL_CONNECTED) {
    Serial.println("Reconnecting to WiFi...");
    WiFi.begin(ssid, pass);
    delay(2000);
  }
  while(!client.connected()){
    Serial.print("\nReconnecting to Server");
    if (client.connect("ESP32Client")){
      client.subscribe(topic);
      delay(500);
    }
  }
}

void sendMQTT(){
  if (millis() - delayTime3 > 2000){
    delayTime3 = millis();
    disAndSend();

    client.publish(topic, jsonData.c_str());
  }
}

void callback(char* topic, byte* payload, int length){
  String message = "";

  for (int i = 0 ; i < length; i++){
    message += (char)payload[i];
  }

  StaticJsonDocument <200> json;
  deserializeJson(json, message);

  if (json[0]["ledState"] == "off" && ledState != "off"){
    digitalWrite(led, LOW);
    ledState = "off";
  }
  else if (json[0]["ledState"] == "on" && ledState != "on"){
    digitalWrite(led, HIGH);
    ledState = "on";
  }
}

void setup(){
  Serial.begin(9600);

  pinMode(trig, OUTPUT);
  pinMode(echo, INPUT);
  dht.begin();
  pinMode(led, OUTPUT);

  WiFi.begin(ssid, pass);
  client.setServer(mqtt_server , 1883);

  client.setCallback(callback);
}


void loop(){
  checkConnection();
  client.loop();
  dhtSensor();
  distanceSensor();
  sendMQTT();
}
