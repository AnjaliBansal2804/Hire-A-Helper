# internship_infosys_2025_hire_a_helper_team_01
# 🛠️ HireHelper: On-Demand Task Assistance Application

## 💡 About the Project

**HireHelper** is a full-stack, on-demand platform designed to seamlessly connect users who need specific tasks performed with local helpers who can assist.It digitalizes the process of hiring and coordination between task creators and helpers.

### 🎯 Goals and Outcomes

The core goal is to facilitate seamless hiring and coordination. Upon completion, the application enables the following key user outcomes:

**Secure Access:** Users can register or log in and verify their identity via email-based OTP verification.

**Task Creation:** Users can easily post new tasks by providing all required details.

**Task Discovery:** Users can browse the feed to find and request available tasks posted by others.

**Coordination:** Task creators receive notifications when someone requests their task.

**Management:** Users can manage ongoing and completed tasks, as well as personal settings and profile information.

### ✨ Key Features

The platform is organized around four core modules:

**Module A: Authentication & Profile Management:** Handles login and registration, OTP verification, and profile updates.

**Module B: Task Posting & Discovery:** Allows users to create tasks (with title, description, location, time, and optional picture) and browse the main task feed.

**Module C: Request Handling & Notifications:** Enables users to send requests for tasks, view received and sent requests, and utilizes a notification system for task owners.

**Module D: Dashboard & Navigation:** Provides a central dashboard with a sidebar linking to all key areas: Feed, My Tasks, Requests, My Requests, Add Task, and Settings.

## 💻 How to Run the Project Locally

To get a local copy up and running, follow these steps.You'll need Node.js and a compatible database to support the defined schema.

### Prerequisites / Project Setup

* Node.js (LTS version recommended)
* npm or yarn (package manager)
* A database environment compatible with the schema (e.g., MongoDB, matching the tables: User, Task, Requests, AcceptedTasks, Notification).
* An SMTP service set up for email OTP verification.

### Installation

1.  **Clone the repository:**

    ```bash
    git clone [Your Repository URL Here]
    cd internship_infosys_2025_hire_a_helper_team_01
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or yarn install
    ```

3.  **Configure Environment Variables:**

    Create a `.env` file in the root directory and add your configuration details, ensuring you include the necessary SMTP credentials for the OTP email verification:

    ```env
    # Database connection details
    MONGO_URI=[Your Database Connection String]
    
    # Server configuration
    PORT=5000
    
    # Authentication (JWT Secret)
    JWT_SECRET=[Your Strong Secret Key]
    
    # Email/OTP Service

    EMAIL_USER=[Your Email User]
    EMAIL_PASS=[Your Email Password]
    ```

4.  **Start the application: Frontend **

    ```bash
    npm run dev
    ```
5. **Start the application: backend server**

   ```bash
   npm start
   ```


The application should now be running and accessible at `http://localhost:5173/`.