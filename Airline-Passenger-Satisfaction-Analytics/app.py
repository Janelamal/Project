import streamlit as st
from pyspark.sql import SparkSession, Row
from pyspark.ml.classification import LogisticRegressionModel
from pyspark.ml.feature import VectorAssembler
import os

# Point to Hadoop
os.environ['HADOOP_HOME'] = "E:/hadoop"  # forward slashes
os.environ['HADOOP_TMP_DIR'] = "E:/hadoop/tmp"

# Make sure tmp folder exists
if not os.path.exists(os.environ['HADOOP_TMP_DIR']):
    os.makedirs(os.environ['HADOOP_TMP_DIR'])

# -----------------------------------
# Spark Session (Windows-friendly)
# -----------------------------------
spark = SparkSession.builder \
    .appName("Airline Passenger Behaviour Analytics") \
    .config("spark.hadoop.io.native.lib.available", "false") \
    .getOrCreate()

# -----------------------------------
# Load Trained Model & Assembler
# -----------------------------------
model_path = "airline_satisfaction_model/airline_satisfaction_model".replace("\\","/")
model = LogisticRegressionModel.load(model_path)
assembler = VectorAssembler.load("feature_assembler/feature_assembler")

# -----------------------------------
# Load Dataset (for analysis views)
# -----------------------------------
df = spark.read.csv(
    "airline_passenger_satisfaction.csv",
    header=True,
    inferSchema=True
)

# -----------------------------------
# UI Title
# -----------------------------------
st.title("✈️ Airline Passenger Behaviour Analysis (PySpark)")
st.write("Big Data analytics & satisfaction prediction using PySpark ML")

# -----------------------------------
# Dataset Preview
# -----------------------------------
st.subheader("📊 Dataset Preview")
st.dataframe(df.limit(100).toPandas())

# -----------------------------------
# Analysis Section
# -----------------------------------
st.subheader("📈 Behaviour Analysis")

analysis = st.selectbox(
    "Select Analysis Type",
    [
        "Satisfaction by Class",
        "Satisfaction by Gender",
        "Delay Impact on Satisfaction",
        "Service Quality vs Satisfaction"
    ]
)

if st.button("Analyze"):
    if analysis == "Satisfaction by Class":
        result = df.groupBy("customer_class", "satisfaction").count()
        st.dataframe(result.toPandas())
    elif analysis == "Satisfaction by Gender":
        result = df.groupBy("Gender", "satisfaction").count()
        st.dataframe(result.toPandas())
    elif analysis == "Delay Impact on Satisfaction":
        result = df.groupBy("satisfaction").avg("arrival_delay_in_minutes")
        st.dataframe(result.toPandas())
    elif analysis == "Service Quality vs Satisfaction":
        result = df.groupBy("satisfaction").avg(
            "seat_comfort",
            "food_and_drink",
            "inflight_entertainment"
        )
        st.dataframe(result.toPandas())

# -----------------------------------
# Prediction Section (REAL MODEL)
# -----------------------------------
st.subheader("🤖 Predict Passenger Satisfaction")

# Input sliders
age = st.slider("Age", 10, 80, 30)
flight_distance = st.slider("Flight Distance", 100, 5000, 800)
wifi = st.slider("Inflight WiFi Service", 1, 5, 3)
food = st.slider("Food and Drink", 1, 5, 3)
seat = st.slider("Seat Comfort", 1, 5, 3)
entertainment = st.slider("Inflight Entertainment", 1, 5, 3)
onboard = st.slider("On-board Service", 1, 5, 3)
legroom = st.slider("Leg Room Service", 1, 5, 3)
baggage = st.slider("Baggage Handling", 1, 5, 3)
checkin = st.slider("Check-in Service", 1, 5, 3)
cleanliness = st.slider("Cleanliness", 1, 5, 3)
dep_delay = st.slider("Departure Delay (minutes)", 0, 300, 0)
arr_delay = st.slider("Arrival Delay (minutes)", 0, 300, 0)

# Categorical encoding
gender_index = st.selectbox("Gender", ["Male", "Female"])
customer_type_index = st.selectbox("Customer Type", ["Loyal Customer", "disloyal Customer"])
travel_type_index = st.selectbox("Type of Travel", ["Business travel", "Personal Travel"])
class_index = st.selectbox("Class", ["Eco", "Eco Plus", "Business"])

gender_map = {"Male": 0.0, "Female": 1.0}
cust_map = {"Loyal Customer": 0.0, "disloyal Customer": 1.0}
travel_map = {"Business travel": 0.0, "Personal Travel": 1.0}
class_map = {"Eco": 0.0, "Eco Plus": 1.0, "Business": 2.0}

if st.button("Predict Satisfaction"):
    input_row = Row(
        age=age,
        flight_distance=flight_distance,
        inflight_wifi_service=wifi,
        food_and_drink=food,
        seat_comfort=seat,
        inflight_entertainment=entertainment,
        onboard_service=onboard,
        leg_room_service=legroom,
        baggage_handling=baggage,
        checkin_service=checkin,
        cleanliness=cleanliness,
        departure_delay_in_minutes=dep_delay,
        arrival_delay_in_minutes=arr_delay,
        Gender_index=gender_map[gender_index],
        customer_type_index=cust_map[customer_type_index],
        type_of_travel_index=travel_map[travel_type_index],
        customer_class_index=class_map[class_index]
    )

    input_df = spark.createDataFrame([input_row])
    input_features = assembler.transform(input_df)
    prediction = model.transform(input_features).select("prediction").collect()[0][0]

    if prediction == 1.0:
        st.success("✅ Passenger is SATISFIED")
    else:
        st.error("❌ Passenger is NOT SATISFIED")

# -----------------------------------
# Download Filtered Data
# -----------------------------------
st.subheader("⬇️ Download Dataset")

csv = df.toPandas().to_csv(index=False)
st.download_button(
    "Download CSV",
    csv,
    "airline_analysis.csv",
    "text/csv"
)
