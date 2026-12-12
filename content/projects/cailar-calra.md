+++
title = "Cailar & Carla"
subtitle = "Bachelor graduation project · 🏆 Honorable Mention"
startDate = "2020-09-01"
endDate = "2021-12-07"
icon = "fa-solid fa-palette"
description = "A tangible color-learning product for children, combining a color sensor, a picture book and a mobile app."
role = "Project lead; programming and electronics."
repo = "https://github.com/mh1006/Cailar-and-Carla"
repoLabel = "GitHub"
stack = ["ESP32", "Color sensor", "Flutter"]
tags = ["design", "portfolio"]
featured = true
deskOrder = 1
cover = "/image/CarlaCaila/crochet.jpg"

[[versions]]
image = "/image/CarlaCaila/sketch1.png"
label = "Concept"
[[versions]]
image = "/image/CarlaCaila/sketch2.png"
label = "Shape Evolution"
[[versions]]
image = "/image/CarlaCaila/sketch3.png"
label = "Circuit Evolution"
[[versions]]
image = "/image/CarlaCaila/sketch4.png"
label = "Detail Enhancement"
[[versions]]
image = "/image/CarlaCaila/product.png"
label = "Final Design"
+++

<p class="eyebrow text-accent">Make every corner a space for exploring colors!</p>

## Product Overview

In Taiwan, there is a growing emphasis on art education, yet a significant gap in students’ understanding and exploration of color concepts. **Cailar & Carla** aimed to bridge this gap by creating an interactive learning product to introduce elementary students to the fundamentals of color theory.

Cailar & Carla is an interactive color learning product designed for elementary students (**ages 7–11**) to explore color theory through hands-on play. 
By integrating a **plush tactile** controller and an accompanying physical **picture book** with a **gamified mobile app**, children can capture colors from their real-world environment to solve challenges. This multimodal approach addresses the lack of engaging, depth-oriented color education in current curriculums.

---

## Research
### Background Research
We conducted a comprehensive literature review on arts education and digital teaching products, focusing on curriculum guidelines and relevant literature, and summarized the following finding:

<div style="display: flex; justify-content: center; text-align: center; gap: 20px; flex-wrap: wrap; margin-top: 30px;">
  
  <div style="flex:0 1 180px; display: flex; flex-direction: column; align-items: center;">
    <div style="background: transparent; width: 100px; height: 100px; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 15px; border: none;">
      <img src="/image/CarlaCaila/magic_book.png" style="width: 70px; border: none !important; outline: none !important; box-shadow: none !important;">
    </div>
     <h3 style="font-weight: bold; margin-bottom: 8px;">Art Education</h3>
    <p style="font-size: 0.9em; color: #bbbbbb; margin: 0; line-height: 1.4;">Establishes connections with students’ life experiences and promotes learning through real-world applications.</p>
  </div>

  <div style="flex:0 1 180px; display: flex; flex-direction: column; align-items: center;">
    <div style="background: transparent; width: 100px; height: 100px; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 15px; border: none;">
      <img src="/image/CarlaCaila/color_wheel.png" style="width: 70px; border: none !important; outline: none !important; box-shadow: none !important;">
    </div>
     <h3 style="font-weight: bold; margin-bottom: 8px;">Color-Related Knowledge</h3>
    <p style="font-size: 0.9em; color: #bbbbbb; margin: 0; line-height: 1.4;">Emphasizes the concepts of hue, saturation, and brightness.</p>
  </div>

  <div style="flex:0 1 180px; display: flex; flex-direction: column; align-items: center;">
    <div style="background: transparent; width: 100px; height: 100px; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 15px; border: none;">
      <img src="/image/CarlaCaila/games.png" style="width: 70px; border: none !important; outline: none !important; box-shadow: none !important;">
    </div>
     <h3 style="font-weight: bold; margin-bottom: 8px;">Game-Based Learning </h3>
    <p style="font-size: 0.9em; color: #bbbbbb; margin: 0; line-height: 1.4;">Enhances learner motivation and improves educational outcomes through immersive, interactive teaching methods. </p>
  </div>

</div>

### Design Goal
Based on the literature review findings, we integrated the following three features into our product design to enhance its educational value:
<div style="display: flex; justify-content: space-around; text-align: center; gap: 20px; flex-wrap: wrap; margin-top: 30px;">
  
  <div class="hover-float-item" style="flex: 1; min-width: 200px; display: flex; flex-direction: column; align-items: center; transition: transform 0.3s ease;">
    <div style="background: white; width: 100px; height: 100px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); border: none;">
      <img src="/image/CarlaCaila/link.png" style="width: 50px; filter: brightness(0); border: none; outline: none; box-shadow: none;">
    </div>
    <p style="font-size: 0.9em; opacity: 0.7;">Connecting Picture Books with Products</p>
  </div>

  <div class="hover-float-item" style="flex: 1; min-width: 200px; display: flex; flex-direction: column; align-items: center; transition: transform 0.3s ease;">
    <div style="background: white; width: 100px; height: 100px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); border: none;">
      <img src="/image/CarlaCaila/imaging.png" style="width: 50px; filter: brightness(0); border: none; outline: none; box-shadow: none;">
    </div>
    <p style="font-size: 0.9em; opacity: 0.7;">Concept Visualization</p>
  </div>

  <div class="hover-float-item" style="flex: 1; min-width: 200px; display: flex; flex-direction: column; align-items: center; transition: transform 0.3s ease;">
    <div style="background: white; width: 100px; height: 100px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); border: none;">
      <img src="/image/CarlaCaila/smartphone.png" style="width: 50px; filter: brightness(0); border: none; outline: none; box-shadow: none;">
    </div>
    <p style="font-size: 0.9em; opacity: 0.7;">Independent App Functionality</p>
  </div>

</div>

<style>
  /* 處理滑鼠移上去的微微浮起效果 */
  .hover-float-item:hover {
    transform: translateY(-10px);
  }
  /* 強制移除圖片可能產生的任何預設邊框 */
  .hover-float-item img {
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
  }
</style>

## Research
Currently, color-related products on the market can be classified into two main categories: educational and technological. Our goal is to design a product that bridges these two areas by combining the strengths, integrating technology, education, playfulness, and color.

<div style="display: flex; justify-content: center; text-align: center; gap: 30px; flex-wrap: wrap; margin-top: 20px; background-color: #FFF9E6; padding: 25px 10px; border-radius: 20px;">
  
  <div style="flex: 0 0 auto; display: flex; flex-direction: column; align-items: center;">
    <div style="width: 80px; height: 80px; display: flex; align-items: center; justify-content: center; margin-bottom: 8px;">
      <img src="/image/CarlaCaila/cpu.png" style="width: 80px; border: none !important; border-radius: 0 !important;">
    </div>
    <p style="font-size: 0.8em; color: #000000; margin: 0;">Technology</p>
  </div>

  <div style="flex: 0 0 auto; display: flex; align-items: center; justify-content: center; height: 80px; padding: 0 5px;">
    <img src="/image/CarlaCaila/plus.png" style="width: 30px; border: none !important; outline: none !important; box-shadow: none !important;">
  </div>

  <div style="flex: 0 0 auto; display: flex; flex-direction: column; align-items: center;">
    <div style="width: 80px; height: 80px; display: flex; align-items: center; justify-content: center; margin-bottom: 8px;">
      <img src="/image/CarlaCaila/teachings.png" style="width: 80px; border: none !important; border-radius: 0 !important;">
    </div>
    <p style="font-size: 0.8em; color: #000000; margin: 0;">Education</p>
  </div>

  <div style="flex: 0 0 auto; display: flex; align-items: center; justify-content: center; height: 80px; padding: 0 5px;">
    <img src="/image/CarlaCaila/plus.png" style="width: 30px; border: none !important; outline: none !important; box-shadow: none !important;">
  </div>

  <div style="flex: 0 0 auto; display: flex; flex-direction: column; align-items: center;">
    <div style="width: 80px; height: 80px; display: flex; align-items: center; justify-content: center; margin-bottom: 8px;">
      <img src="/image/CarlaCaila/dancing.png" style="width: 80px; border: none !important; border-radius: 0 !important;">
    </div>
    <p style="font-size: 0.8em; color: #000000; margin: 0;">Playfulness</p>
  </div>

  <div style="flex: 0 0 auto; display: flex; align-items: center; justify-content: center; height: 80px; padding: 0 5px;">
    <img src="/image/CarlaCaila/plus.png" style="width: 30px; border: none !important; outline: none !important; box-shadow: none !important;">
  </div>

  <div style="flex: 0 0 auto; display: flex; flex-direction: column; align-items: center;">
    <div style="width: 80px; height: 80px; display: flex; align-items: center; justify-content: center; margin-bottom: 8px;">
      <img src="/image/CarlaCaila/color_wheel2.png" style="width: 80px; border: none !important; border-radius: 0 !important;">
    </div>
    <p style="font-size: 0.8em; color: #000000; margin: 0;">Color</p>
  </div>

</div>

### Competitor Analysis

![Product](/image/CarlaCaila/competitorAnalysis.png) 

## Concept Sketch

### 1. Concept
![Product](/image/CarlaCaila/sketch1.png)

### 2. Shape Evolution
![Product](/image/CarlaCaila/sketch2.png)

### 3. Circuit Evolution
![Product](/image/CarlaCaila/sketch3.png)

### 4. Detail Enhancement
![Product](/image/CarlaCaila/sketch4.png)

### 5. Mobile App Interface
![Product](/image/CarlaCaila/sketch5.png)

## Final Design
The product is divided into three parts.
![Product](/image/CarlaCaila/product.png)

### Key Features
* **Tangible Interaction**: A plush-covered device that encourages children (**ages 7–11**) to explore their surroundings physically.
* **Gamified Pedagogy**: Transforms abstract color theory into an engaging story-driven game.
* **Full-Stack Implementation**: Managed the end-to-end data pipeline from physical hardware sensors to an interactive mobile interface, ensuring seamless data flow and system stability.

### Picture Book
Used with the color sensor for an enhanced learning experience.

The story follows a quest to find lost colors, gradually introducing concepts such as color theory, color mixing, HSL, and complementary colors and other related topics. This journey culminates in a lively carnival where characters engage in various color-themed games.
![Circuit Diagram](/image/CarlaCaila/picBook.png)

### Mobile App
![Circuit Diagram](/image/CarlaCaila/mobileApp.png)

### Color Sensor
![Circuit Diagram](/image/CarlaCaila/colorSensor.png)

#### Hardware Circuit Design
![Circuit Diagram](/image/CarlaCaila/circuitDiagram.png)
* **Environmental Adaptability**: The integrated **LED Light Reinforcement** compensates for insufficient ambient light.
* **Power Efficiency**: The circuit uses a step-down module to convert 9V input into the precise voltage required for the ESP32 and sensors, ensuring long-term stability.
* **Low-Latency Feedback**: The system is optimized to transmit sensed data to the **Flutter App** immediately upon button press, creating a responsive learning loop for children.

![Circuit Diagram](/image/CarlaCaila/howToUse.png)

## Product testing

### Participants
* Total: 10 students
* Age range: 7 to 11 years old

### Testing Format
* Conducted in one-on-one or one-on-two sessions
* Each session lasted approximately 40 minutes

### Testing Process
* **Pre-Test:** Assessed students' existing knowledge of color concepts.
* **Storybook Teaching:** Introduced color knowledge through engaging storytelling.
* **Game Experience:** Allowed students to interact with the product and explore game features.
* **Post-Test:**
    * Reassessed students' color knowledge
    * Evaluated learning outcomes
    * Gathered feedback on product usability
    
![Circuit Diagram](/image/CarlaCaila/usabilityTest.png)

Before testing, most students had limited color knowledge, and older students did not necessarily possess more understanding of color concepts.

### What Worked Well
The game offers various difficulty levels.
*  Older students can engage with advanced levels and avoid boredom.
* Younger students can enjoy simpler levels, finding fun in the game.

### What Could Be Enhanced
Simplify color knowledge instruction for better understanding.
* Some students are still confused of the content after the instruction.
* Younger students required additional guidance to understand certain concepts.
Improve button design to make the indicator mark more visible and the button easier to press.


**Overall students provided positive feedback on our product.**

---

## Tech Stack

### **Hardware & Firmware**
* **Microcontroller**: ESP32 (NodeMCU32S).
* **Color Sensor**: TCS34725.
* **Programming Environment**: Arduino IDE (C/C++).
* **Programming Protocol**: Bluetooth Low Energy (BLE).

### **Software & Design**
* **Framework**: Flutter (Dart).
* **UI/UX Design**: Adobe Illustrator.

---

## Contribution
### Individual Responsibilities
* **Project leader &  Lead Developer:** Led key hardware decisions and took primary responsibility for sensor electronics design and software development.
* **Sensor Electronics Design:** Selected electronic components, designed the circuitry, and integrated internal components to enable color sensing.
* **Programming:** Developed the sensor firmware, implemented data transfer between the sensor and mobile app, and built single-player and two-player online games.

### Collaborative Responsibilities
*	Concept Development
*	Preliminary Research
*	Product Testing

---

## Team & Acknowledgments
This project received the **Honorable Mention Award** in the Graduation Project Competition.

* **Team Members**: **Ming-Hua Hsieh**, Ching-Yung Fan, Hsin-Yu Tsai, Po-Yin Pan, and Li-Han Lin.
* **Supervisor**: Kun-Yi Lin (linkuenyi@ntnu.edu.tw)
* **Institution**: National Taiwan Normal University (NTNU), Taipei, Taiwan