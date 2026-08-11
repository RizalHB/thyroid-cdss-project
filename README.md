# 🩺 Differentiated Thyroid Cancer Clinical Decision Support System

---

## 📋 Table of Contents

* [About the Project](#-about-the-project)
* [Project Background](#-project-background)
* [Project Objectives](#-project-objectives)
* [Key Features](#-key-features)
* [Clinical Decision-Support Workflow](#-clinical-decision-support-workflow)
* [Application Modules](#-application-modules)
* [Machine Learning Models](#-machine-learning-models)
* [Screenshots](#-screenshots)
* [Technology Stack](#️-technology-stack)
* [System Architecture](#️-system-architecture)
* [Project Structure](#-project-structure)
* [Installation](#️-installation)
* [Environment Configuration](#️-environment-configuration)
* [Running the Application](#️-running-the-application)
* [Model and Dataset](#-model-and-dataset)
* [Clinical Decision-Support Considerations](#-clinical-decision-support-considerations)
* [Future Improvements](#-future-improvements)
* [Project Purpose](#-project-purpose)
* [Contributing](#-contributing)
* [License](#-license)

---

# 📌 About the Project

**Differentiated Thyroid Cancer Clinical Decision Support System (CDSS)** is a web-based application developed to support clinical decision-making related to **differentiated thyroid cancer**.

The system combines a **React frontend**, **Django backend**, **SQLite database**, and machine learning models to provide an interactive environment for working with patient clinical features and generating prediction results.

The application is designed to transform patient clinical information into a machine-learning prediction that can be reviewed by the user as part of the clinical decision-support process.

The system is intended to **support clinical decision making**, rather than replace professional clinical judgment.

---

# 🏥 Project Background

Differentiated thyroid cancer is an important clinical condition in which patient information and clinical characteristics can contribute to the assessment process.

Clinical data can contain multiple features that may be difficult to evaluate consistently when considered manually.

This project explores the use of machine learning as a decision-support component for differentiated thyroid cancer.

The application provides a graphical interface where patient clinical features can be entered and submitted to the backend for prediction.

The resulting information can then be reviewed through the application's prediction, history, and performance interfaces.

The overall concept is:

```text
Patient Clinical Features
          │
          ▼
    Data Processing
          │
          ▼
 Machine Learning Model
          │
          ▼
 Prediction Result
          │
          ▼
 Clinical Decision Support
```

---

# 🎯 Project Objectives

The main objectives of this project are:

1. **Provide a web-based clinical decision-support interface**
   for working with differentiated thyroid cancer predictions.

2. **Process patient clinical features**
   as input for machine learning prediction.

3. **Apply machine learning models**
   to generate prediction results from clinical feature data.

4. **Provide an interactive prediction workflow**
   through a React-based user interface.

5. **Store prediction-related information**
   through a Django backend and SQLite database.

6. **Provide prediction history**
   so previous prediction records can be reviewed.

7. **Provide performance information**
   to help evaluate the machine learning models.

8. **Support clinical decision making**
   by presenting machine-learning-based information in an accessible interface.

---

# 🚀 Key Features

## 🧑‍⚕️ 1. Patient Clinical Feature Input

The application provides an interface for entering patient clinical features.

The entered information is used as input for the machine learning prediction process.

The workflow is designed to make the prediction process structured and accessible through a web interface.

---

## 🔮 2. Differentiated Thyroid Cancer Prediction

The main functionality of the application is generating a prediction related to **differentiated thyroid cancer** based on the provided patient clinical features.

The prediction process follows the general workflow:

```text
Clinical Features
       ↓
Frontend Input
       ↓
Django Backend
       ↓
Feature Processing
       ↓
Machine Learning Model
       ↓
Prediction
       ↓
Frontend Result
```

---

## 📋 3. Prediction Panel

The Prediction Panel provides the main interface for performing a prediction.

Users can provide the required clinical features and initiate the prediction process.

The prediction result is then returned from the backend and displayed through the React application.

---

## 🕘 4. Prediction History

The application provides a history interface for previously performed predictions.

This allows users to review prediction records rather than relying only on the most recent prediction.

The history interface can also provide a chronological view of previous prediction activity.

---

## 📊 5. Model Performance Panel

The application includes a performance interface for displaying machine learning model performance information.

This provides a dedicated area for reviewing model evaluation information within the application.

---

## 📈 6. Interactive Web Interface

The frontend is developed using **React**, providing an interactive user experience.

The application communicates with the Django backend to exchange clinical input, prediction requests, prediction results, and related application data.

---

## 🗄️ 7. Prediction Data Management

The Django backend provides server-side application logic and database integration.

**SQLite** is used as the project's database for storing application data.

---

# 🔄 Clinical Decision-Support Workflow

The overall workflow can be represented as:

```text
                    ┌──────────────────────┐
                    │        User          │
                    │   Clinical User      │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │    React Frontend    │
                    │                      │
                    │ Clinical Feature     │
                    │ Input                │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │    Django Backend    │
                    │                      │
                    │ Request Processing   │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │ Feature Processing   │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │ Machine Learning     │
                    │ Models               │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │ Prediction Result    │
                    └──────────┬───────────┘
                               │
                    ┌──────────┴───────────┐
                    │                      │
                    ▼                      ▼
          ┌──────────────────┐   ┌──────────────────┐
          │ Prediction Panel │   │ Prediction       │
          │                  │   │ History          │
          └──────────────────┘   └──────────────────┘
                    │
                    ▼
          ┌──────────────────┐
          │ Clinical         │
          │ Decision Support │
          └──────────────────┘
```

---

# 🧩 Application Modules

```text
Differentiated Thyroid Cancer CDSS
│
├── 🔮 Prediction
│   ├── Clinical Feature Input
│   └── Prediction Result
│
├── 🕘 Prediction History
│   └── Previous Prediction Records
│
├── 📊 Performance
│   └── Model Performance Information
│
└── 🩺 Clinical Decision Support
    └── Prediction Information for Decision Support
```

---

# 🤖 Machine Learning Models

The project includes multiple trained machine learning models:

| Model                  | File                      |
| ---------------------- | ------------------------- |
| Decision Tree          | `decision_tree.pkl`       |
| Gradient Boosting      | `gradient_boosting.pkl`   |
| K-Nearest Neighbors    | `knn.pkl`                 |
| Logistic Regression    | `logistic_regression.pkl` |
| Random Forest          | `random_forest.pkl`       |
| Support Vector Machine | `svm.pkl`                 |

The project also contains:

```text
models/
└── feature_columns.pkl
```

The `feature_columns.pkl` file is used to preserve the feature information required by the prediction pipeline.

The presence of multiple models allows the project to compare different machine learning approaches for the prediction task.

---

# 🖥️ Screenshots

The screenshots are stored directly inside the repository under:

```text
screenshots/
```

This keeps the documentation images together with the project source code.

---

## 1. 🕘 Empty History Panel

The History Panel before prediction records are available.

<img src="screenshots/1%20Empty%20History%20Panel.png" alt="Empty History Panel" width="900">

---

## 2. 🔮 Empty Prediction Panel

The Prediction Panel before a prediction has been submitted.

<img src="screenshots/2%20Empty%20Prediction%20Panel.png" alt="Empty Prediction Panel" width="900">

---

## 3. 📊 Empty Performance Panel

The Performance Panel before performance information is populated.

<img src="screenshots/3%20Empty%20Performance%20Panel.png" alt="Empty Performance Panel" width="900">

---

## 4. 🩺 Make Prediction

The prediction interface used to enter patient clinical features and initiate the prediction process.

<img src="screenshots/4%20Make%20Prediction.png" alt="Make Prediction" width="900">

---

## 5. 🕘 Filled History Panel

The History Panel after prediction records have been generated.

<img src="screenshots/5%20Filled%20History%20Pannel.png" alt="Filled History Panel" width="900">

---

## 6. 📊 Filled Performance Panel

The Performance Panel displaying available machine learning performance information.

<img src="screenshots/6%20Filled%20Performance%20Pannel.png" alt="Filled Performance Panel" width="900">

---

# 🛠️ Technology Stack

| Technology       | Purpose                                     |
| ---------------- | ------------------------------------------- |
| **React**        | Frontend user interface                     |
| **JavaScript**   | Frontend application logic                  |
| **Axios**        | Communication between React and Django      |
| **React Router** | Frontend routing                            |
| **Chart.js**     | Data visualization                          |
| **Django**       | Backend web framework                       |
| **Python**       | Backend and machine learning implementation |
| **SQLite**       | Application database                        |
| **scikit-learn** | Machine learning models                     |
| **Pandas**       | Data processing                             |
| **NumPy**        | Numerical computation                       |
| **Git**          | Version control                             |

---

# 🏗️ System Architecture

The application follows a frontend-backend architecture.

```text
┌─────────────────────────────────────────────┐
│                  User                       │
│                                             │
│        Clinical Decision Support            │
└─────────────────────┬───────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────┐
│               React Frontend                │
│                                             │
│  ┌────────────┐ ┌────────────┐ ┌─────────┐ │
│  │ Prediction │ │  History   │ │Performance│
│  │   Panel    │ │   Panel    │ │  Panel  │ │
│  └────────────┘ └────────────┘ └─────────┘ │
└─────────────────────┬───────────────────────┘
                      │
                 HTTP / API
                      │
                      ▼
┌─────────────────────────────────────────────┐
│               Django Backend                │
│                                             │
│       API / Business Logic / Processing     │
└─────────────────────┬───────────────────────┘
                      │
          ┌───────────┴────────────┐
          │                        │
          ▼                        ▼
┌───────────────────┐   ┌─────────────────────┐
│ Machine Learning  │   │       SQLite        │
│ Models            │   │      Database       │
│                   │   │                     │
│ • Decision Tree   │   │ Prediction Records  │
│ • Gradient Boost  │   │ Application Data    │
│ • KNN             │   │                     │
│ • Logistic Reg.   │   └─────────────────────┘
│ • Random Forest   │
│ • SVM             │
└───────────────────┘
```

---

# 📁 Project Structure

The main project structure is:

```text
thyroid_cdss_project/
│
├── backend/
│   └── config/
│       └── db.sqlite3
│
├── dataset/
│   └── Thyroid_Diff.csv
│
├── frontend/
│   ├── package.json
│   ├── package-lock.json
│   └── ...
│
├── models/
│   ├── decision_tree.pkl
│   ├── feature_columns.pkl
│   ├── gradient_boosting.pkl
│   ├── knn.pkl
│   ├── logistic_regression.pkl
│   ├── random_forest.pkl
│   └── svm.pkl
│
├── notebooks/
│   └── ...
│
├── screenshots/
│   ├── 1 Empty History Panel.png
│   ├── 2 Empty Prediction Panel.png
│   ├── 3 Empty Performance Panel.png
│   ├── 4 Make Prediction.png
│   ├── 5 Filled History Pannel.png
│   └── 6 Filled Performance Pannel.png
│
├── requirements.txt
├── .gitignore
└── README.md
```

> **Note:** `venv/` and the local SQLite database are intentionally excluded from Git through `.gitignore`.

---

# ⚙️ Installation

## Requirements

Before running the project, make sure the following are installed:

* Python 3.x
* Node.js
* npm
* Git
* A modern web browser

---

## 1. Clone the Repository

After the project has been uploaded to GitHub:

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
cd YOUR-REPOSITORY
```

Replace the repository URL with the actual GitHub repository URL.

---

## 2. Create a Python Virtual Environment

Create a new virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
venv\Scripts\Activate.ps1
```

If using Command Prompt:

```cmd
venv\Scripts\activate
```

---

## 3. Install Python Dependencies

Install the dependencies listed in `requirements.txt`:

```bash
pip install -r requirements.txt
```

---

## 4. Install React Dependencies

Move into the frontend directory:

```bash
cd frontend
```

Install the Node.js dependencies:

```bash
npm install
```

Then return to the project root:

```bash
cd ..
```

---

# 🔧 Environment Configuration

If the Django backend requires environment variables, create a `.env` file according to the project's configuration.

Example:

```text
SECRET_KEY=your-secret-key
DEBUG=True
```

> Never commit `.env` files containing secrets or credentials to GitHub.

If the current project does not use environment variables, this step can be skipped.

---

# 🗄️ Database Configuration

The project uses **SQLite** as its database.

The local database is located at:

```text
backend/config/db.sqlite3
```

The database file is intentionally excluded from the Git repository through `.gitignore`.

If the Django application contains the required migrations, initialize the database with:

```bash
python manage.py migrate
```

Run this command from the directory containing `manage.py`.

---

# ▶️ Running the Application

The application consists of two main components:

```text
React Frontend
       │
       │ API requests
       ▼
Django Backend
```

Both components need to be running during development.

---

## 1. Start the Django Backend

Activate the Python virtual environment:

```powershell
venv\Scripts\Activate.ps1
```

Move to the Django directory containing `manage.py`:

```powershell
cd backend
```

Start the Django development server:

```powershell
python manage.py runserver
```

The backend will normally be available at:

```text
http://127.0.0.1:8000/
```

---

## 2. Start the React Frontend

Open another terminal in VS Code.

Move to the frontend directory:

```powershell
cd frontend
```

Start the React development server:

```powershell
npm start
```

The React application will normally be available at:

```text
http://localhost:3000/
```

---

# 🧪 Model and Dataset

## Dataset

The project includes a dataset located at:

```text
dataset/
└── Thyroid_Diff.csv
```

The dataset contains clinical information used during the machine learning development process.

The exact meaning, preprocessing, feature definitions, and target-label encoding should be documented alongside the dataset or in the relevant notebooks.

---

## Trained Models

The trained machine learning models are stored in:

```text
models/
```

Available model files include:

```text
decision_tree.pkl
gradient_boosting.pkl
knn.pkl
logistic_regression.pkl
random_forest.pkl
svm.pkl
```

The project also stores:

```text
feature_columns.pkl
```

to maintain the feature-column information required by the prediction pipeline.

---

# 📊 Model Performance

The application includes a dedicated Performance Panel for displaying model performance information.

The project contains multiple machine learning approaches, including:

* Decision Tree
* Gradient Boosting
* K-Nearest Neighbors
* Logistic Regression
* Random Forest
* Support Vector Machine

The Performance Panel provides a way to review the available evaluation information through the application's interface.

Model performance should be interpreted according to the evaluation methodology used during model development.

---

# 🩺 Clinical Decision-Support Considerations

This project is designed as a **clinical decision-support system**.

Its purpose is to provide machine-learning-based information that may support clinical decision-making related to differentiated thyroid cancer.

The system should **not be interpreted as a replacement for qualified healthcare professionals, clinical examination, diagnostic testing, or established clinical guidelines**.

Predictions generated by the system should be evaluated together with appropriate clinical information and professional judgment.

The project is intended primarily as a software and machine-learning decision-support application.

---

# 🚧 Future Improvements

Potential improvements include:

* Improved user authentication and authorization
* More comprehensive input validation
* Additional machine learning models
* Model comparison and selection
* More detailed model-performance visualization
* Improved prediction-history filtering
* Exportable prediction reports
* PDF report generation
* More detailed patient record management
* Improved API documentation
* Automated model retraining
* Model version management
* Enhanced security
* Production deployment configuration
* Containerized deployment using Docker
* Comprehensive automated testing
* Improved responsive design

---

# 🎓 Project Purpose

This project demonstrates the development of a web-based **Clinical Decision Support System for Differentiated Thyroid Cancer** using modern web development and machine learning technologies.

The project combines:

```text
Patient Clinical Features
          ↓
     Data Processing
          ↓
   Machine Learning
          ↓
      Prediction
          ↓
   Result Presentation
          ↓
Clinical Decision Support
```

The application demonstrates how machine learning models can be integrated with a web-based system to provide an interactive environment for clinical decision-support research and development.

---

# 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

To contribute:

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Test the changes.
5. Commit your changes.
6. Push the branch.
7. Create a Pull Request.

Example:

```bash
git checkout -b feature/new-feature

git add .

git commit -m "feat: add new feature"

git push origin feature/new-feature
```

---

# 📄 License

This project does not currently specify an open-source license.

If you intend to distribute the project as open-source software, add an appropriate license file such as:

```text
LICENSE
```

and update this section accordingly.

---

# 👨‍💻 Project Information

| Information           | Details                                                        |
| --------------------- | -------------------------------------------------------------- |
| **Project Name**      | Differentiated Thyroid Cancer Clinical Decision Support System |
| **Application Type**  | Web-Based Clinical Decision Support System                     |
| **Frontend**          | React                                                          |
| **Backend**           | Django                                                         |
| **Database**          | SQLite                                                         |
| **Prediction Target** | Differentiated Thyroid Cancer                                  |
| **Model Input**       | Patient Clinical Features                                      |
| **Machine Learning**  | Multiple Classification Models                                 |
| **Main Purpose**      | Support Clinical Decision Making                               |
| **Dataset**           | `Thyroid_Diff.csv`                                             |
| **Model Files**       | `.pkl` trained models                                          |
| **Visualization**     | Chart.js                                                       |

---

# ⭐ Conclusion

The **Differentiated Thyroid Cancer Clinical Decision Support System** integrates a React frontend, Django backend, SQLite database, and multiple machine learning models into a single web-based application.

By providing patient clinical feature input, prediction functionality, prediction history, and model performance information, the system creates an interactive environment for exploring machine-learning-based clinical decision support.

The project demonstrates the integration of **machine learning, backend APIs, database management, and modern frontend development** in a healthcare-oriented software application.
