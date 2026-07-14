import os
os.environ["OPENBLAS_NUM_THREADS"] = "1"

import streamlit as st
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score


st.set_page_config(page_title="Marketing Analytics Dashboard", layout="wide")

st.title("📊 Marketing Campaign Performance Intelligence System")
st.write("Marketing ROI & Conversion Prediction Platform")


@st.cache_data
def load_data():
    return pd.read_csv("realistic_marketing_campaign_dataset.csv")

df = load_data()


df['Acquisition_Cost'] = df['Acquisition_Cost'].replace(r'[\$,]', '', regex=True)
df['Acquisition_Cost'] = pd.to_numeric(df['Acquisition_Cost'], errors='coerce')
df['Duration'] = pd.to_numeric(df['Duration'], errors='coerce')

numeric_cols = ['ROI', 'Conversion_Rate', 'Clicks', 'Impressions', 'Engagement_Score']
for col in numeric_cols:
    df[col] = pd.to_numeric(df[col], errors='coerce')

df = df.dropna()


st.sidebar.subheader("📊 Filter Dashboard")

selected_channel = st.sidebar.selectbox(
    "Filter by Channel",
    ["All"] + list(df['Channel_Used'].unique())
)

if selected_channel != "All":
    df = df[df['Channel_Used'] == selected_channel]


st.subheader("📌 Campaign Overview")

col1, col2, col3 = st.columns(3)

col1.metric("📢 Total Campaigns", len(df))
col2.metric("📈 Average ROI", round(df['ROI'].mean(), 2))
col3.metric("🔄 Avg Conversion Rate", round(df['Conversion_Rate'].mean(), 4))

st.markdown("---")


categorical_cols = ['Campaign_Type', 'Target_Audience', 'Channel_Used']
df_encoded = pd.get_dummies(df, columns=categorical_cols, drop_first=True)

features = [col for col in df_encoded.columns
            if col not in ['ROI', 'Conversion_Rate']]

X = df_encoded[features]
y_roi = df_encoded['ROI']
y_conv = df_encoded['Conversion_Rate']


X_train, X_test, y_roi_train, y_roi_test, y_conv_train, y_conv_test = train_test_split(
    X, y_roi, y_conv, test_size=0.2, random_state=42
)


@st.cache_resource
def train_models(X_train, y_roi_train, y_conv_train):
    model_roi = LinearRegression()
    model_conv = LinearRegression()

    model_roi.fit(X_train, y_roi_train)
    model_conv.fit(X_train, y_conv_train)

    return model_roi, model_conv

model_roi, model_conv = train_models(X_train, y_roi_train, y_conv_train)


roi_pred_test = model_roi.predict(X_test)
conv_pred_test = model_conv.predict(X_test)

r2_roi = r2_score(y_roi_test, roi_pred_test)
r2_conv = r2_score(y_conv_test, conv_pred_test)

st.subheader("📈 Model Performance")
st.write(f"ROI Model R² Score: {round(r2_roi, 3)}")
st.write(f"Conversion Model R² Score: {round(r2_conv, 3)}")

st.markdown("---")


st.sidebar.header("🎯 Predict New Campaign")

campaign_type = st.sidebar.selectbox("Campaign Type", df['Campaign_Type'].unique())
target_audience = st.sidebar.selectbox("Target Audience", df['Target_Audience'].unique())
channel_used = st.sidebar.selectbox("Channel Used", df['Channel_Used'].unique())
duration = st.sidebar.slider("Duration (Days)", 1, 90, 30)
clicks = st.sidebar.slider("Clicks", 0, int(df['Clicks'].max()), 500)
impressions = st.sidebar.slider("Impressions", 0, int(df['Impressions'].max()), 3000)
engagement_score = st.sidebar.slider("Engagement Score", 0, 10, 5)
acquisition_cost = st.sidebar.number_input("Acquisition Cost", 1000.0, 50000.0, 10000.0)

input_dict = {
    'Clicks': clicks,
    'Impressions': impressions,
    'Engagement_Score': engagement_score,
    'Acquisition_Cost': acquisition_cost,
    'Duration': duration
}

for col in X.columns:
    if col.startswith("Campaign_Type_"):
        input_dict[col] = 1 if col == f"Campaign_Type_{campaign_type}" else 0
    elif col.startswith("Target_Audience_"):
        input_dict[col] = 1 if col == f"Target_Audience_{target_audience}" else 0
    elif col.startswith("Channel_Used_"):
        input_dict[col] = 1 if col == f"Channel_Used_{channel_used}" else 0

input_df = pd.DataFrame([input_dict])
input_df = input_df[X.columns]


if st.sidebar.button("🚀 Predict Performance"):

    predicted_roi = model_roi.predict(input_df)[0]
    predicted_conv = model_conv.predict(input_df)[0]

    st.subheader("📊 Predicted Campaign Performance")

    col1, col2 = st.columns(2)
    col1.metric("💰 Predicted ROI", round(predicted_roi, 2))
    col2.metric("🔄 Predicted Conversion Rate", round(predicted_conv, 4))

    
    profit = predicted_roi - acquisition_cost
    st.subheader("💵 Estimated Profitability")

    if profit > 0:
        st.success(f"Projected Profit: {round(profit, 2)}")
    else:
        st.error(f"Projected Loss: {round(profit, 2)}")

    
    st.subheader("🧠 Campaign Insights")

    if predicted_roi < df['ROI'].mean():
        st.warning("ROI below average. Improve targeting or engagement.")
    else:
        st.success("ROI above average. Strong campaign strategy.")


st.subheader("📊 Average Conversion Rate by Channel")

channel_avg = df.groupby('Channel_Used')['Conversion_Rate'].mean()

fig, ax = plt.subplots()
ax.bar(channel_avg.index, channel_avg.values)
ax.set_xlabel("Channel")
ax.set_ylabel("Average Conversion Rate")
plt.xticks(rotation=45)
st.pyplot(fig)

st.subheader("💰 ROI vs Acquisition Cost")

fig2, ax2 = plt.subplots()
ax2.scatter(df['Acquisition_Cost'], df['ROI'])
ax2.set_xlabel("Acquisition Cost")
ax2.set_ylabel("ROI")
st.pyplot(fig2)


st.subheader("🔥 ROI Feature Importance")

coef_df = pd.DataFrame({
    "Feature": X.columns,
    "Coefficient": model_roi.coef_
}).sort_values(by="Coefficient", ascending=False)

top_features = coef_df.head(10)

fig3, ax3 = plt.subplots()
ax3.barh(top_features["Feature"], top_features["Coefficient"])
ax3.set_xlabel("Impact on ROI")
st.pyplot(fig3)
st.success("✔ Marketing Intelligence Dashboard Loaded Successfully")