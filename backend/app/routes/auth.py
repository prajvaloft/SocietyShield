from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.dependencies import get_current_user

from app.schemas.user import (
    UserCreate,
    UserLogin
)

from app.auth import (
    hash_password,
    verify_password,
    create_access_token
)

router = APIRouter(
    tags=["Authentication"]
)


@router.get("/me")
def get_me(
    current_user: User = Depends(get_current_user)
):
    return {
        "authenticated": True,
        "username": current_user.username,
        "role": current_user.role
    }


@router.post("/register")
def register_user(
    user: UserCreate,
    db: Session = Depends(get_db)
):

    existing_user = (
        db.query(User)
        .filter(User.username == user.username)
        .first()
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Username already exists"
        )

    new_user = User(
        username=user.username,
        email=user.email,
        password=hash_password(user.password),
        role="user"
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "User created successfully"
    }


@router.post("/login")
def login_user(
    user: UserLogin,
    db: Session = Depends(get_db)
):

    db_user = (
        db.query(User)
        .filter(User.username == user.username)
        .first()
    )

    print("=" * 50)
    print("LOGIN ATTEMPT")
    print("USERNAME:", user.username)
    print("DB USER:", db_user)

    if not db_user:
        print("USER NOT FOUND")
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    print("INPUT PASSWORD:", user.password)
    print("STORED HASH:", db_user.password)

    password_match = verify_password(
        user.password,
        db_user.password
    )

    print("PASSWORD MATCH:", password_match)

    if not password_match:
        print("PASSWORD INCORRECT")
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    token = create_access_token(
        {
            "sub": db_user.username,
            "role": db_user.role
        }
    )

    print("LOGIN SUCCESS")
    print("=" * 50)

    return {
        "access_token": token,
        "token_type": "bearer"
    }