# internship_infosys_2025_hire_a_helper_team_01
# 🛠️ HireHelper: On-Demand Task Assistance Application

## 💡 About the Project

[cite_start]**HireHelper** is a full-stack, on-demand platform designed to seamlessly connect users who need specific tasks performed with local helpers who can assist[cite: 3]. [cite_start]It digitalizes the process of hiring and coordination between task creators and helpers[cite: 5].

### 🎯 Goals and Outcomes

[cite_start]The core goal is to facilitate seamless hiring and coordination[cite: 5]. Upon completion, the application enables the following key user outcomes:

* [cite_start]**Secure Access:** Users can register or log in and verify their identity via email-based OTP verification[cite: 7].
* [cite_start]**Task Creation:** Users can easily post new tasks by providing all required details[cite: 9].
* [cite_start]**Task Discovery:** Users can browse the feed to find and request available tasks posted by others[cite: 10].
* [cite_start]**Coordination:** Task creators receive notifications when someone requests their task[cite: 11].
* [cite_start]**Management:** Users can manage ongoing and completed tasks, as well as personal settings and profile information[cite: 12].

### ✨ Key Features

[cite_start]The platform is organized around four core modules[cite: 13]:

* [cite_start]**Module A: Authentication & Profile Management:** Handles login and registration [cite: 14, 19][cite_start], OTP verification [cite: 14, 20][cite_start], and profile updates[cite: 14, 51].
* [cite_start]**Module B: Task Posting & Discovery:** Allows users to create tasks (with title, description, location, time, and optional picture) [cite: 15, 34] [cite_start]and browse the main task feed[cite: 15, 36].
* [cite_start]**Module C: Request Handling & Notifications:** Enables users to send requests for tasks [cite: 16, 42][cite_start], view received and sent requests [cite: 16, 43][cite_start], and utilizes a notification system for task owners[cite: 16, 44].
* [cite_start]**Module D: Dashboard & Navigation:** Provides a central dashboard with a sidebar linking to all key areas: Feed, My Tasks, Requests, My Requests, Add Task, and Settings [cite: 17, 22-28].

## 💻 Running the Project Locally (The "How")

To get a local copy up and running, follow these steps. [cite_start]You'll need Node.js and a compatible database to support the defined schema[cite: 60].

### Prerequisites

* Node.js (LTS version recommended)
* npm or yarn (package manager)
* [cite_start]A database environment compatible with the schema (e.g., MongoDB, matching the tables: User, Task, Requests, AcceptedTasks, Notification) [cite: 60-88].
* [cite_start]An SMTP service set up for email OTP verification[cite: 20].

### Installation

1.  **Clone the repository:**

    ```bash
    git clone [Your Repository URL Here]
    cd HireHelper
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or yarn install
    ```

3.  **Configure Environment Variables:**

    [cite_start]Create a `.env` file in the root directory and add your configuration details, ensuring you include the necessary SMTP credentials for the OTP email verification[cite: 20, 7]:

    ```env
    # Database connection details
    DB_URI=[Your Database Connection String]
    
    # Server configuration
    PORT=3000
    
    # Authentication (JWT Secret)
    JWT_SECRET=[Your Strong Secret Key]
    
    # Email/OTP Service
    SMTP_HOST=[Your SMTP Host]
    SMTP_PORT=[Your SMTP Port]
    SMTP_USER=[Your Email User]
    SMTP_PASS=[Your Email Password]
    ```

4.  **Database Migration/Seeding:**

    [cite_start]Run your migration scripts (specific command depends on your ORM/database technology) to set up the database schema with the required tables: **User, Task, Requests, AcceptedTasks, and Notification** [cite: 60-88].

5.  **Start the application:**

    ```bash
    npm start
    # or node server.js (depending on your entry file)
    ```

The application should now be running and accessible at `http://localhost:5173/`.

---
Would you like me to continue with the full database schema definition and the visual mockups section to finalize the `README.md`?