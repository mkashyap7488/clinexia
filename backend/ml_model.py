import joblib

model = joblib.load("alert_model.pkl")
scaler = joblib.load("alert_scaler.pkl")

def predict_probability(v):
    X = [[v["heartRate"], v["spo2"], v["temperature"]]]
    Xs = scaler.transform(X)
    return float(model.predict_proba(Xs)[0][1])
