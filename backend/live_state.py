import random
from emergency import is_emergency

PATIENTS = ["P001", "P002", "P003", "P004", "P005", "P006"]

def generate_state():
    state = {}

    for p in PATIENTS:
        hr = random.randint(70, 150)
        spo2 = random.randint(85, 99)
        temp = round(random.uniform(36, 40), 1)
        ml_prob = round(random.uniform(0.1, 0.95), 2)

        vitals = {
            "heartRate": hr,
            "spo2": spo2,
            "temperature": temp,
            "mlProbability": ml_prob,
        }

        vitals["emergency"] = is_emergency(vitals)
        state[p] = vitals

    return state
