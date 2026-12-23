from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Settings read from environment variables, then from `backend/.env`."""

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    # Default matches the local Postgres started by `docker compose up`.
    database_url: str = (
        "postgresql+psycopg://rfp_brain:rfp_brain@localhost:5432/rfp_brain"
    )


settings = Settings()
