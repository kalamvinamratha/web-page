from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app) # Allows React to talk to this backend

@app.route('/api/submit', methods=['POST'])
def handle_submit():
    data = request.json # Grab the data sent by React

    # Extract fields
    name = data.get('name')
    dob = data.get('dob')
    email = data.get('email')
    phone = data.get('phone')

    # Validation Check
    if not all([name, dob, email, phone]):
        return jsonify({"error": "All fields are required"}), 400

    # TODO: Database insertion logic goes here (e.g., using sqlite3 or SQLAlchemy)
    print(f"Received: {name}, {dob}, {email}, {phone}") 

    return jsonify({"message": "Data saved successfully!", "status": "success"}), 201

if __name__ == '__main__':
    app.run(port=5000, debug=True)