def is_emergency(v):
    return (
        v["mlProbability"] > 0.7 or
        v["heartRate"] > 120 or
        v["spo2"] < 92 or
        v["temperature"] > 38
    )
