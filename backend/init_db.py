from database import SessionLocal, engine
from models import user, plan, movie, Base
from core.security import get_password_hash

def init_db():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Create mock plans
    plan1 = plan.Plan(name="اشتراک ۱ ماهه", days=30, price_toman=120000)
    plan2 = plan.Plan(name="اشتراک ۳ ماهه", days=90, price_toman=320000)
    plan3 = plan.Plan(name="اشتراک ۶ ماهه", days=180, price_toman=600000)
    db.add_all([plan1, plan2, plan3])

    # Create default user
    db_user = user.User(
        email="test@example.com",
        username="testuser",
        first_name="کاربر",
        last_name="تستی",
        hashed_password=get_password_hash("123456")
    )
    db.add(db_user)

    # Create movies
    movie_data = [
        {
            "id": "m1", "title": "مسافر شب", "year": 2024, "durationMin": 124, "rating": 7.8,
            "genres": "اکشن,درام", "poster": "/posters/Movies Wallpaper Collection_YasDL.com (1).jpg",
            "backdrop": "/posters/Movies Wallpaper Collection_YasDL.com (10).jpg",
            "description": "یک داستان پرتعلیق درباره‌ی انتخاب‌های سخت، رفاقت‌های قدیمی و مسیری که در تاریکی روشن می‌شود."
        },
        {
            "id": "m2", "title": "سکوت شهر", "year": 2023, "durationMin": 109, "rating": 7.4,
            "genres": "معمایی,جنایی", "poster": "/posters/Movies Wallpaper Collection_YasDL.com (11).jpg",
            "backdrop": "/posters/Movies Wallpaper Collection_YasDL.com (12).jpg",
            "description": "وقتی شواهد با هم جور درنمی‌آیند، یک کارآگاه باید از دل سکوت شهر حقیقت را بیرون بکشد."
        },
        {
            "id": "m3", "title": "طلوع دوباره", "year": 2022, "durationMin": 132, "rating": 8.1,
            "genres": "ماجراجویی,فانتزی", "poster": "/posters/Movies Wallpaper Collection_YasDL.com (13).jpg",
            "backdrop": "/posters/Movies Wallpaper Collection_YasDL.com (100).jpg",
            "description": "قهرمانی که همه چیز را از دست داده، فرصتی برای شروعی تازه پیدا می‌کند—اما با بهایی سنگین."
        }
    ]

    for m in movie_data:
        db_movie = movie.Movie(**m)
        db.add(db_movie)
        
        # Add download links (KingMovie style)
        links = [
            movie.DownloadLink(movie_id=m["id"], quality="1080p BluRay", tag="دوبله فارسی", url=f"http://dl.litemovie.local/movies/{m['id']}/1080p-dub.mkv"),
            movie.DownloadLink(movie_id=m["id"], quality="720p BluRay", tag="دوبله فارسی", url=f"http://dl.litemovie.local/movies/{m['id']}/720p-dub.mkv"),
            movie.DownloadLink(movie_id=m["id"], quality="1080p WEB-DL", tag="زیرنویس چسبیده", url=f"http://dl.litemovie.local/movies/{m['id']}/1080p-sub.mkv"),
            movie.DownloadLink(movie_id=m["id"], quality="480p WEB-DL", tag="زیرنویس چسبیده", url=f"http://dl.litemovie.local/movies/{m['id']}/480p-sub.mkv"),
        ]
        db.add_all(links)

    db.commit()
    db.close()
    print("Database initialized with movies, plans and a test user (testuser / 123456)")

if __name__ == "__main__":
    init_db()
