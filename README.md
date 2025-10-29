Transaction Management System by Lcid Lumenario

A full stack app for managing transactions with a user friendly UI and easy to use design.


1. FEATURES
- Transactions table displaying all current transactions and their full details (Date, Account Number, Account Holder Name, Amount, Status)
- Separate tabs and sections for each transaction status (Pending, Settled, Failed)
- Modal form to create new transactions
- Color coded transaction statuses
  - Pending (Yellow)
  - Settled (Green)
  - Failed (Red)
- Dark mode & Light mode toggle
- CSV file-based data storage

2. TECH STACK

  - Backend
    - Framework: Ruby on Rails 7.2 (API-only mode)
    - Language: Ruby 3.3.1
    - Data Storage: CSV file
    - Dependencies: rack-cors GEM for CORS handling
  
  - Frontend
    - Framework: React 18.x
    - Language: JavaScript
    - HTTP Client: Axios
    - Stylesheet: CSS3

3. PREREQUISITES

- Ruby: version 3.3.1 or higher
- Rails: version 7.2 or higher
- npm: version 6.x or higher
- Git for cloning the repository

4. INSTALLATION

- Step 1: Cloning the repository
   
   - run the following via terminal:
     - "git clone https://github.com/LcidLL/transaction-management-system.git"
     - "cd transaction-management-system"
  
- Step 2: Backend setup
   
   - run the following via terminal:
     - "cd backend/transactions_api"
     - "bundle install"
  
- Step 3: Frontend setup

   - run the following via terminal
     - "cd frontend/transactions-app"
     - "npm install"
  
- Step 4: Running the app

   - run the following on separate terminals:

   - backend
     - "cd backend/transactions_api"
     - "rails server"
     
   - frontend
     - "cd frontend/transactions-app"
     - "npm start"
