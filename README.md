# React & Spring Boot Student CRUD Application

Bu proje, arka planda **Spring Boot** (Java, Spring Data JPA) ve ön planda **React** (Vite) kullanılarak geliştirilmiş tam yığın (Full-Stack) bir öğrenci (Student) yönetim sistemidir. Proje, temel CRUD (Create, Read, Update, Delete) operasyonlarını içerir ve veritabanı olarak gömülü bir mimari kullanır.

# 🛠️ Mimari ve Teknolojiler

![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## ✨ CRUD Özellikleri

Uygulama, öğrenci (Student) verileri üzerinde aşağıdaki entegre işlemleri destekler:

* **GET:** Tüm öğrencileri listeleme veya belirli bir öğrencinin detaylarını görüntüleme.
* **POST:** Yeni öğrenci kaydı oluşturma.
* **PUT:** Mevcut öğrenci bilgilerini (Ad, Soyad, E-posta vb.) güncelleme.
* **DELETE:** Sistemden bir öğrenci kaydını silme.

---
## 🧪 API & Frontend Testing
Uygulamanın RESTful endpoint'leri `StudentController` mimarisi üzerinden test edilmiş, React ön yüz bileşenleri ile asenkron API çağrıları (fetch/axios) entegre edilerek istemci ve sunucu arasındaki veri akışının doğruluğu tescillenmiştir.

---
## 📂 Dizin Yapısı ve Önemli Konumlar

* **`src/main/java/.../controller/`**: İstemciden (React) gelen istekleri karşılayan `StudentController` sınıfı.

* **`src/main/java/.../entity/`**: Veritabanı şemasını belirleyen `Student` veri modeli.

* **`src/main/java/.../repository/`**: Veritabanı sorguları için `StudentRepository` arayüzü.

* **`frontend/`**: Vite tabanlı React uygulamasının yer aldığı arayüz dizini.

* **`data/`**: Uygulamanın kullandığı dosya tabanlı `Student_db` veritabanı alanı.
---

## 🛠️ Kurulum & Çalıştırma (Local Development)

### 1. Gereksinimler
* Java Development Kit (JDK)
* Node.js & npm (Frontend için)
* Maven (Proje kök dizinindeki wrapper kullanılabilir)

Projeyi klonlayın ve kök dizine gidin:
```bash
git clone <repo-url>
```
```bash
# 2. Maven kullanarak projeyi çalıştırın:
./mvnw spring-boot:run
````
```bash
# 3. Ön Yüzü (Frontend) Çalıştırma:
Ayrı bir terminal penceresinde frontend dizinine geçiş yapın, bağımlılıkları yükleyin ve geliştirici sunucusunu ayağa kaldırın
cd frontend
npm install
npm run dev
````

👨‍💻 Geliştirici İletişim
Ayberk Arda

Software Developer | Computer Programming, Istanbul Kültür University (İKÜ)
