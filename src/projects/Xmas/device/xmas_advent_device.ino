
// XMMAS ADVENT DEVICE - Tivadar Debnar 2025
// Libraries
#include <WiFiNINA.h>                                              // WiFi Connection
#include <LiquidCrystal_I2C.h>                                     // For LCD I2C
#include <ArduinoHttpClient.h>
#include <Wire.h>
#include <EEPROM.h>                                                // To Store Information After Disconnecting the Device

#define EEPROM_REPORT_TIMING_ADDRESS 0                             // Memory Address for Report Timing
#define EEPROM_SOUND_ADDRESS 1                                     // Memory Address for Sound

// PIN Layout
const byte NEW_MESSAGE_LED_PIN = 13;
const byte CANDLE_LED_PIN_1 = 12;
const byte CANDLE_LED_PIN_2 = 11;
const byte CANDLE_LED_PIN_3 = 10;
const byte CANDLE_LED_PIN_4 = 9;
const byte MESSAGE_BUTTON = 8;
const byte BUZZER = 7;

// Communication
const char SSID[] = "VM5256153";                                   // WIFI NAME
const char WIFI_PASSWORD[] = "vdtj3vzksAtwegxs";                   // WIFI PASSWORD
const char URL[] = "portfolio-2023-nf5z.onrender.com";             // Server URL the Device Sends POST Requests
const int PORT = 443;                                              // HTTP with SSL Uses Port 443
const int POLL_FREQUENCY_IN_SEC = 60 * 5;                          // Frequency for refreshing display data
const byte PING_RETRIES = 5;                                       // Num of times or error message
int status = WL_IDLE_STATUS;                                       // WiFi Radio Status
bool isServerResponsive = false;                                   // To stop proceeding with calls

// Loop
unsigned long lastCrawlTime = 0;                                   // Elapsed Time from last sceen scroll
unsigned long startTime = 0;                                       // Elapsed Time from Device Start
const int CRAWL_TIME_MS = 300;                                     // Scroll on every n MS
const byte LCD_ROW_LENGTH = 16;                                    // 1602 LCD screen
const byte MAX_MESSAGES = 1;                                       // Can be set > 1 for circular display
bool isMessageDisplayEnabled = false;                              // Do not override endpont error and response
bool isRefetchEnabled = false;                                     // Avoid multiple button presses
int currentCharIndex = 0;                                          // Scroll position in message
int currentMsgIndex = 0;                                           // Unused when circular display is disabled                                     
int messageCount = 0;                                              // Unused when circular display is disabled   
bool hasUnreadMessage = false;
bool isCandle1On = false;
bool isCandle2On = false;
bool isCandle3On = false;
bool isCandle4On = false;
unsigned long lastLedToggleTime = 0;
const unsigned long BLINK_INTERVAL_MS = 100; // adjust speed of blink
bool ledState = false;



struct Message {
  String name;
  String text;
  bool unread;
};


// Initialise
WiFiSSLClient wifi;                                                
HttpClient client = HttpClient(wifi, URL, PORT);  
LiquidCrystal_I2C lcd(0x27, 16, 2);

Message messages[MAX_MESSAGES];

bool i2CAddrTest(uint8_t addr) {
  Wire.beginTransmission(addr);
  return (Wire.endTransmission() == 0);
}


void setup() {
  Serial.begin(9600);
  Serial.println("BOOTING...");
  startTime = millis();
  lastCrawlTime = millis();
  
  EEPROM.begin();

  // Pin Setup
  pinMode(NEW_MESSAGE_LED_PIN, OUTPUT);
  pinMode(CANDLE_LED_PIN_1, OUTPUT);
  pinMode(CANDLE_LED_PIN_2, OUTPUT);
  pinMode(CANDLE_LED_PIN_3, OUTPUT);
  pinMode(CANDLE_LED_PIN_4, OUTPUT);
  pinMode(MESSAGE_BUTTON, INPUT_PULLUP);
  digitalWrite(CANDLE_LED_PIN_1, HIGH);
  digitalWrite(CANDLE_LED_PIN_2, HIGH);
  digitalWrite(CANDLE_LED_PIN_3, HIGH);
  digitalWrite(CANDLE_LED_PIN_4, HIGH);

  lcd.init();
  lcd.backlight();
  lcd.setCursor(0,0);
  printLCD("  XMAS - 2025   ", "    WELCOME!    ");                // Welcome Text
  connectWiFi();
}

void connectWiFi() {                                               // WIFI
  digitalWrite(NEW_MESSAGE_LED_PIN, HIGH);
  byte attempt = 1;                                                // Init Attempt Counter
  byte maxAttempts = 3;                                            // After 3 Attempt Return
  
  while (status != WL_CONNECTED && attempt <= maxAttempts) {       // Not Connected and Attempt Left
    status = WiFi.begin(SSID, WIFI_PASSWORD);                      // Attempt to Connect to WiFi Network
    String msgLine1 = "                ";                          // LCD Display
    String msgLine2 = "CONN. ATTEMPT: " + String(attempt);
    printLCD(msgLine1, msgLine2);
    delay(5000);                                                   // Retry in 5 Sec
    attempt++;                                                     
  }

  if (status == WL_CONNECTED) {                                    // If Connected
    String msgLine1 = "                ";
    String msgLine2 = "CONNECTED       ";                          // LCD Display Success
    printLCD(msgLine1, msgLine2);                                  
    digitalWrite(NEW_MESSAGE_LED_PIN, LOW);
    makeNoise();
    delay(1000);
  } else {                                                         // LCD Display Failure
      String msgLine1 = "                ";
      String msgLine2 = "NOT CONNECTED   ";
      printLCD(msgLine1, msgLine2);
      digitalWrite(NEW_MESSAGE_LED_PIN, LOW);
      delay(1000);
  }

  Serial.println("Connected to WiFi " + String(status));
  digitalWrite(CANDLE_LED_PIN_1, LOW);
  digitalWrite(CANDLE_LED_PIN_2, LOW);
  digitalWrite(CANDLE_LED_PIN_3, LOW);
  digitalWrite(CANDLE_LED_PIN_4, LOW);
  ping();
}

void makeNoise() {
    digitalWrite(LED_BUILTIN, HIGH);
    tone(BUZZER, 50);
    delay(20);
    noTone(BUZZER);
}

void clearLCD() {                        
  lcd.setCursor(0, 0);                                             // Set Upper Row Cursor to the Beggining
  lcd.print("                ");                                   // Print Upper Line
  lcd.setCursor(0, 1);                                             // Set Lower Cursor to the Beggining
  lcd.print("                ");                                   // Print Lower Line
}

void printLCD(String line1, String line2) {                        // Print a message to the LCD.
  clearLCD();
  lcd.setCursor(0, 0);                                             // Set Upper Row Cursor to the Beggining
  lcd.print(line1);                                                // Print Upper Line
  lcd.setCursor(0, 1);                                             // Set Lower Cursor to the Beggining
  lcd.print(line2);                                                // Print Lower Line
}

String scrollText(const String &text) {
    const int WIDTH = LCD_ROW_LENGTH;

    const String paddedText = "";                                        // Initialise with Empty String
    for (byte i = 0; i < WIDTH; i++) { paddedText += " "; }         // Add Left Padding
    paddedText += text;                                                   // Concatinate Input String
    for (byte i = 0; i < 1; i++) { paddedText += " "; }        // Add Right Padding (May be Omitted)
    int totalLen = paddedText.length();

    String result = paddedText.substring(currentCharIndex, currentCharIndex + WIDTH);

    currentCharIndex++;
    if (currentCharIndex >= totalLen) currentCharIndex = 0;

    return result;
}

String padLCDContent(String str) {                                 // Centre a String into LCD Length
  const byte length = str.length();                                // Get the Input Length
  const byte spaces = LCD_ROW_LENGTH - length;                     // Get the Leftover Spaces
  const byte spacesLeft = spaces / 2;                              // Round Down (Floor) Left Padding
  const byte spacesRight = LCD_ROW_LENGTH - length - spacesLeft;   // Odd String Length Will Adjust 1 Space Left

  if (spaces < 0) return "String Too Long!";                       // Do Not Display Strings Outside of the Boundaries

  const String result = "";                                        // Initialise with Empty String
  for (byte i = 0; i < spacesLeft; i++) { result += " "; }         // Add Left Padding
  result += str;                                                   // Concatinate Input String
  for (byte i = 0; i < spacesRight; i++) { result += " "; }        // Add Right Padding (May be Omitted)
  return result;
}


String getRequest(String name, String path) {
  isMessageDisplayEnabled = false;
  digitalWrite(NEW_MESSAGE_LED_PIN, HIGH);
  printLCD("", name + "...");

  if (status != WL_CONNECTED) connectWiFi();

  if (client.connect(URL, 443)) {
    client.println(path);
    client.println("Host: portfolio-2023-nf5z.onrender.com");
    client.println("User-Agent: ArduinoWiFi/1.1");
    client.println("Accept: */*");
    client.println("Connection: close");
    client.println();

    Serial.println("--- RESPONSE START ---");

    String response = "";
    unsigned long timeout = millis();

    while (client.connected() && millis() - timeout < 30000) {
      while (client.available()) {
        char c = client.read();
        response += c;
        timeout = millis();
      }
    }
    
    Serial.println("Response: ");
    Serial.println(response);
    makeNoise();

    if (response.indexOf("<<<") >= 0) {
      printLCD("", "OK");
    } else {
      printLCD("", "ERROR");
    }
    
    digitalWrite(NEW_MESSAGE_LED_PIN, LOW);
    delay(1000);
    return response;
  }

  printLCD("", "ERROR");
  makeNoise();
  delay(1000);

  return "";
}

void ping() {               
  byte attempt = 0;
  bool success = false;

  while (attempt < PING_RETRIES && !success) {
    attempt++;
    String response = getRequest("PING " + String(attempt) + " ", "GET /projects/xmas_2025/device HTTP/1.1");

    if (response.indexOf("<<<OK>>>") >= 0) {
      success = true;
      poll();
    }
  }

  if (success == false) {
    printLCD("", "NO SERVER RESP..");
  }
}

String extractResponseText(String response) {
  int start = response.indexOf("<<<");
  int end = response.indexOf(">>>");

  if (start != -1 && end != -1 && end > start) {
    String content = response.substring(start + 3, end); // +3 to skip "<<<"
    Serial.println("Content: " + content);
    isMessageDisplayEnabled = true;
    return content;
  } else {
    Serial.println("No valid message content found!");
    printLCD("", "NO VALID MESSAGES");
    return "";
  }
}

void poll() {
  const String candleResponse = getRequest("LOAD CANDLES", "GET /projects/xmas_2025/candles/device HTTP/1.1");
  const String extractedCandleStateResponse = extractResponseText(candleResponse);
  const String messageResponse = getRequest("LOAD MESSAGES", "GET /projects/xmas_2025/message/device HTTP/1.1");
  const String extractedMessageResponse = extractResponseText(messageResponse);

  if (extractedCandleStateResponse) {
    setCandles(extractedCandleStateResponse);
  }

  if (extractedMessageResponse) { 
    parseMessages(extractedMessageResponse);
  }

  isRefetchEnabled = true;
}

void setCandles(String state) {
  digitalWrite(CANDLE_LED_PIN_1, LOW);
  digitalWrite(CANDLE_LED_PIN_2, LOW);
  digitalWrite(CANDLE_LED_PIN_3, LOW);
  digitalWrite(CANDLE_LED_PIN_4, LOW);
  Serial.println("Candle State");
  Serial.println(state);

  if(state.length() == 4) {
    if (state[0] == '1') digitalWrite(CANDLE_LED_PIN_4, HIGH);
    if (state[1] == '1') digitalWrite(CANDLE_LED_PIN_3, HIGH);
    if (state[2] == '1') digitalWrite(CANDLE_LED_PIN_2, HIGH);
    if (state[3] == '1') digitalWrite(CANDLE_LED_PIN_1, HIGH);
  }
}

void parseMessages(String input) {
  messageCount = 0;

  while (input.length() > 0 && messageCount < MAX_MESSAGES) {
    int sep = input.indexOf('|');

    String pair;
    if (sep == -1) {
      pair = input;
      input = "";
    } else {
      pair = input.substring(0, sep);
      input = input.substring(sep + 1);
    }

    pair.trim();

    // Find first and second colon
    int c1 = pair.indexOf(':');
    int c2 = pair.indexOf(':', c1 + 1);

    if (c1 == -1 || c2 == -1) continue;

    // Extract fields
    messages[messageCount].name   = pair.substring(0, c1);
    messages[messageCount].text   = pair.substring(c1 + 1, c2);
    messages[messageCount].unread = pair.substring(c2 + 1) == "true";

    messages[messageCount].name.trim();
    messages[messageCount].text.trim();

    messageCount++;
  }

  if (messages[0].unread) {
    hasUnreadMessage = true;
  } else {
    hasUnreadMessage = false;
  }
}

void markMessageAsRead() {
    isMessageDisplayEnabled = false;
    isRefetchEnabled = false;
    makeNoise();

    String response = getRequest("MESSAGE SEEN", "PUT /projects/xmas_2025/message/device/markread HTTP/1.1");
    poll();
    isRefetchEnabled = true;
}

void displayMessages() {
  if (messageCount == 0) return;

  String messageText = messages[currentMsgIndex].text;
  String displayText = scrollText(messages[currentMsgIndex].text);
  const String displayName = messages[currentMsgIndex].name.substring(0, 16);
  Serial.println(displayText);

  lcd.setCursor(0, 0);
  lcd.print(displayText);                                   // Top line scrolls
  lcd.setCursor(0, 1);
  lcd.print(padLCDContent(displayName)); // Bottom line static
}

void loop() {
  unsigned long now = millis();

  // Message scrolling
  unsigned long lastCrawlElapsedTime = (now - lastCrawlTime);
  if (lastCrawlElapsedTime >= CRAWL_TIME_MS && isMessageDisplayEnabled) {
    displayMessages();
    lastCrawlTime = now;
  }

  // Polling
  unsigned long elapsedTime = (now - startTime) / 1000;
  if (elapsedTime >= POLL_FREQUENCY_IN_SEC) {    
    messageCount = 0;
    currentMsgIndex = 0; 
    currentCharIndex = 0;
    startTime = millis();

    if (isServerResponsive) {
      poll();
    } else {
      ping();
    }                     
  }

  // Handle LED blinking for unread messages
  if (!isRefetchEnabled) {
    // Do nothing if still fetching
    digitalWrite(NEW_MESSAGE_LED_PIN, HIGH); // or LOW depending on your fetch logic
  } else if (hasUnreadMessage) {
    // Blink LED
    if (now - lastLedToggleTime >= BLINK_INTERVAL_MS) {
      ledState = !ledState;
      digitalWrite(NEW_MESSAGE_LED_PIN, ledState ? HIGH : LOW);
      lastLedToggleTime = now;
    }
  } else {
    // No unread message → LED off
    digitalWrite(NEW_MESSAGE_LED_PIN, LOW);
    ledState = false;
  }

  // Button press to mark message read
  if (digitalRead(MESSAGE_BUTTON) == 0 && isRefetchEnabled) {
    markMessageAsRead();
  }
}
