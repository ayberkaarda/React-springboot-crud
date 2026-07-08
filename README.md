# React & Spring Boot Employee CRUD Application

Bu proje, arka planda **Spring Boot** (Java, Spring Data JPA) ve ön planda **React** (Vite) kullanılarak geliştirilmiş tam yığın (Full-Stack) bir çalışan (Employee) yönetim sistemidir. Proje, temel CRUD (Create, Read, Update, Delete) operasyonlarını içerir ve veritabanı olarak gömülü bir mimari kullanır.

# 🛠️ Mimari ve Teknolojiler

![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## ✨ CRUD Özellikleri

Uygulama, çalışan (Employee) verileri üzerinde aşağıdaki entegre işlemleri destekler:

* **GET:** Tüm çalışanları listeleme veya belirli bir çalışanın detaylarını görüntüleme.
* **POST:** Yeni çalışan kaydı oluşturma.
* **PUT:** Mevcut çalışan bilgilerini (Ad, Soyad, E-posta vb.) güncelleme.
* **DELETE:** Sistemden bir çalışan kaydını silme.

---
## 🧪 API & Frontend Testing
Uygulamanın RESTful endpoint'leri `EmployeeController` mimarisi üzerinden test edilmiş, React ön yüz bileşenleri ile asenkron API çağrıları (fetch/axios) entegre edilerek istemci ve sunucu arasındaki veri akışının doğruluğu tescillenmiştir.

---
## 📂 Dizin Yapısı ve Önemli Konumlar

* **`src/main/java/.../controller/`**: İstemciden (React) gelen istekleri karşılayan `EmployeeController` sınıfı.

* **`src/main/java/.../entity/`**: Veritabanı şemasını belirleyen `Employee` veri modeli.

* **`src/main/java/.../repository/`**: Veritabanı sorguları için `EmployeeRepository` arayüzü.

* **`frontend/`**: Vite tabanlı React uygulamasının yer aldığı arayüz dizini.

* **`data/`**: Uygulamanın kullandığı dosya tabanlı `employee_db` veritabanı alanı.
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
