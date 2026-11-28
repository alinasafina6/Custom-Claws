import os
from flask import Flask, render_template
from dotenv import load_dotenv
from supabase import create_client

load_dotenv()
app = Flask(__name__)

url = os.environ.get("SUPABASE_URL")
key = os.environ.get("SUPABASE_KEY")
supabase = create_client(url, key)

@app.route('/')
def home():
    return "Supabase connected successfully!"

# New route for the interactive canvas
@app.route('/designer')
def designer():
    return render_template('designer.html')

if __name__ == '__main__':
    app.run(debug=True, port=8080)