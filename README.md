# modernized_investment_portfolio_manager
Modernized version of the COBOL Legacy Benchmark Suite (CLBS), a production-grade Investment Portfolio Management System

## Setup Instructions

### Prerequisites
- Node.js 20.19+ (20.x) or 22.12+ and npm (required by Vite 7: `^20.19.0 || >=22.12.0`)
- Python 3.12 or 3.13 and [Poetry](https://python-poetry.org/docs/#installation) (`backend/poetry.lock` pins `psycopg-binary==3.2.9`, which provides wheels up to Python 3.13)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/COG-GTM/modernized_investment_portfolio_manager.git
   cd modernized_investment_portfolio_manager
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   poetry install
   ```
   > **Note:** Use Poetry (`backend/pyproject.toml` / `backend/poetry.lock`) rather than `pip install -r requirements.txt`. `backend/requirements.txt` pins `fastapi==0.68.0` and `pydantic==1.10.12`, which fail to import on Python 3.12.4+.

4. **Setup database** (from the `backend` directory)
   ```bash
   poetry run bash ./setup_database.sh
   ```
   This script will:
   - Run Alembic migrations to create the database schema
   - Seed the database with sample portfolio data
   - Verify the setup was successful

### Running the Application

1. **Start the backend server** (from the `backend` directory)
   ```bash
   poetry run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

2. **Start the frontend development server** (in a separate terminal, from the repository root)
   ```bash
   npm run dev
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

### Database Management

**Quick database commands** (run from the `backend` directory):
- Fresh setup: `poetry run bash ./setup_database.sh`
- Manual seeding: `poetry run python seed_database.py`
- Verify data: `poetry run python verify_persistence.py`
