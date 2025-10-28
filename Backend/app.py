# import pickle
# import numpy as np

# with open('pipe.pkl', 'rb') as file:
#     model = pickle.load(file)

# sample_data = np.array([[
#     512.4,   # network_packet_size (float)
#     1,       # protocol_type (e.g., 0=HTTP, 1=TCP, 2=UDP)
#     3,       # login_attempts
#     120.5,   # session_duration (seconds)
#     0,       # encryption_used (e.g., 0=None, 1=TLS 1.2)
#     78.9,    # ip_reputation_score
#     1,       # failed_logins
#     2,       # browser_type (e.g., 0=chrome, 1=firefox, 2=ie, 3=opera)
#     0.8      # unusual_time_access (score between 0–1)
# ]])
# result = model.predict(sample_data)

# print("Prediction:", result)

from flask import Flask, request, jsonify
import pickle
import numpy as np
from flask_cors import CORS  # to allow React to access API

app = Flask(__name__)
CORS(app)

# Load your trained model
with open('pipe.pkl', 'rb') as file:
    model = pickle.load(file)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()

    # Extract values in the same order as training
    features = np.array([[
        data['network_packet_size'],
        data['protocol_type'],
        data['login_attempts'],
        data['session_duration'],
        data['encryption_used'],
        data['ip_reputation_score'],
        data['failed_logins'],
        data['browser_type'],
        data['unusual_time_access']
    ]])

    prediction = model.predict(features)[0]
    return jsonify({'prediction': int(prediction)})

if __name__ == '__main__':
    app.run(debug=True)
