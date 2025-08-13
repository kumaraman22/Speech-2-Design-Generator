import speech_recognition as sr
import openai
import pyttsx3
import os
from PIL import Image
import requests
from io import BytesIO

# Initialize TTS engine
engine = pyttsx3.init()
engine.say("Hello! I'm your design assistant. Speak your design idea.")
engine.runAndWait()

# Configure OpenAI
openai.api_key = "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"  # Replace with your key

# Capture speech
def listen_for_prompt():
    recognizer = sr.Recognizer()
    with sr.Microphone() as source:
        print("Listening for your design prompt...")
        audio = recognizer.listen(source)
        try:
            prompt = recognizer.recognize_google(audio)
            print(f"You said: {prompt}")
            return prompt
        except sr.UnknownValueError:
            print("Sorry, I didn’t catch that.")
            return None
        except sr.RequestError as e:
            print("Could not request results; {0}".format(e))
            return None

# Generate image using OpenAI's DALL·E
def generate_design_image(prompt):
    response = openai.Image.create(
        prompt=prompt,
        n=1,
        size="512x512"
    )
    image_url = response['data'][0]['url']
    print("Design generated. Downloading...")
    img_data = requests.get(image_url).content
    with open("generated_design.png", 'wb') as handler:
        handler.write(img_data)
    img = Image.open("generated_design.png")
    img.show()
    engine.say("Here is your design!")
    engine.runAndWait()

# Main flow
if __name__ == "__main__":
    user_prompt = listen_for_prompt()
    if user_prompt:
        generate_design_image(user_prompt)
    else:
        engine.say("No valid prompt received. Please try again.")
        engine.runAndWait()
