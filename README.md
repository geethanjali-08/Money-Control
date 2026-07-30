# 💰 Money Control – Stock Market Analysis & Portfolio Management

## 📌 Project Overview

Money Control is a web-based stock market analysis and portfolio management application that enables users to monitor market trends, track investments, and visualize financial data through interactive dashboards. The project also includes a Deep Learning module for stock price prediction using an LSTM (Long Short-Term Memory) model.

The application is designed to provide investors with real-time market insights, portfolio tracking, and predictive analytics in a simple and user-friendly interface.

---

## 🚀 Features

- 🔐 User Authentication (Login & Signup)
- 📊 Interactive Dashboard
- 📈 Portfolio Management
- 💹 Trading Interface
- 📉 Market Snapshot
- 📰 Latest Market News
- 🌍 Economic Indicators
- 📋 Market Movers
- 📊 Sensex & Indices Overview
- 📈 Interactive Stock Charts
- 🤖 LSTM-based Stock Price Prediction
- 📱 Responsive UI

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Bootstrap
- React Bootstrap
- Chart.js
- Lightweight Charts
- Axios
- React Router DOM

### Backend (Mock API)
- JSON Server

### Machine Learning
- Python
- TensorFlow / Keras
- LSTM Neural Network
- Jupyter Notebook

---

## 📂 Project Structure

```
Money-Control/
│
├── moneycontrol-fe/
│   ├── src/
│   │   ├── components/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── public/
│   ├── db.json
│   ├── package.json
│   └── vite.config.js
│
├── DL/
│   ├── model.ipynb
│   ├── lstm_stock_model.h5
│   └── CANBK.csv
│
├── UI/
│   ├── Login.png
│   └── Signup.png
│
└── CANARA_SHARE.csv
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/Money-Control.git
```

Navigate to the frontend folder:

```bash
cd Money-Control/moneycontrol-fe
```

Install dependencies:

```bash
npm install
```

---

## ▶️ Run the Project

### Start React Application

```bash
npm run dev
```

### Start Mock API

```bash
npm run server
```

The application will be available at:

```
http://localhost:5173
```

JSON Server:

```
http://localhost:5001
```

---

## 🤖 Deep Learning Module

The project contains an LSTM model for stock price prediction.

Files:

- `model.ipynb` – Model training notebook
- `lstm_stock_model.h5` – Trained model
- `CANBK.csv` – Dataset used for training

The model predicts future stock prices based on historical market data.

---

## 📊 Modules

### Authentication
- User Login
- User Registration

### Dashboard
- Portfolio Summary
- Market Overview
- Market Snapshot
- Trading Interface

### Market
- Sensex Overview
- Indices Table
- Market Movers
- Economic Indicators
- Financial News

### Portfolio
- Holdings
- Investment Tracking
- Performance Visualization

### Prediction
- LSTM-based Stock Forecasting

---

## 📷 Screenshots

### Login Page

`UI/Login.png`

### Signup Page

`UI/Signup.png`

---

## 📦 Dependencies

- React
- Vite
- Axios
- Bootstrap
- React Bootstrap
- React Router DOM
- Chart.js
- Lightweight Charts
- JSON Server
- TensorFlow/Keras (Python)

---

## 🎯 Future Enhancements

- Live Stock Market API Integration
- AI-based Buy/Sell Recommendations
- Portfolio Risk Analysis
- Candlestick Charts
- Watchlist Feature
- Email Notifications
- Multi-user Authentication with JWT
- Cloud Deployment
- Mobile Application

---

## 🎓 Academic Purpose

This project was developed as part of a college academic project to demonstrate the concepts of:

- Frontend Web Development
- Financial Dashboard Design
- Portfolio Management
- Data Visualization
- Machine Learning for Stock Prediction
- React Application Development

---

## 📄 License

This project is developed for educational and learning purposes only.

```

This README matches the structure of your ZIP (React + Vite frontend, JSON Server backend, and LSTM stock prediction module) and is suitable for a college project submission or GitHub repository.
