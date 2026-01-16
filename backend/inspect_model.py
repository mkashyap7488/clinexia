import joblib

model = joblib.load("alert_model.pkl")
scaler = joblib.load("alert_scaler.pkl")
threshold = joblib.load("alert_threshold.pkl")

print("MODEL TYPE:", type(model))
print("SCALER TYPE:", type(scaler))
print("THRESHOLD:", threshold)

if hasattr(model, "n_features_in_"):
    print("MODEL EXPECTS FEATURES:", model.n_features_in_)

if hasattr(scaler, "n_features_in_"):
    print("SCALER EXPECTS FEATURES:", scaler.n_features_in_)
