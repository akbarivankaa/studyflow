

# Rancangan Arsitektur AI Task Generator - StudyFlow



## 1. Tujuan Fitur



Fitur AI Task Generator dirancang untuk membantu pengguna StudyFlow membuat tugas perkuliahan dengan lebih mudah. Pengguna cukup memasukkan deskripsi tugas menggunakan teks bebas, kemudian layanan AI akan mengolah informasi tersebut menjadi data tugas yang terstruktur.



Data yang dihasilkan AI meliputi judul tugas, mata kuliah, deadline, dan prioritas. Hasil tersebut akan ditampilkan pada form sebagai draf yang masih bisa diperiksa dan diedit oleh pengguna sebelum disimpan.



## 2. Diagram Arsitektur AI



```mermaid

flowchart TD

&#x20;   A\["Pengguna memasukkan deskripsi tugas"]

&#x20;   B\["Frontend React"]

&#x20;   TB1{{"TRUST BOUNDARY 1<br/>Browser ke Backend"}}

&#x20;   C\["Backend NestJS<br/>JWT Guard dan DTO Validation"]

&#x20;   D\["AI Service<br/>Mengirim prompt ke Gemini"]

&#x20;   ENV\["Backend .env<br/>GEMINI\_API\_KEY"]

&#x20;   TB2{{"TRUST BOUNDARY 2<br/>Backend ke Provider AI"}}

&#x20;   E\["Google Gemini API"]

&#x20;   F\["Backend NestJS<br/>normalize() dan validasi output"]

&#x20;   G\["Frontend React<br/>Menampilkan hasil sebagai draf"]

&#x20;   H\["Pengguna memeriksa dan mengedit"]

&#x20;   I\["Pengguna menekan tombol Simpan"]

&#x20;   J\["POST /tasks<br/>JWT Guard"]

&#x20;   K\["Database PostgreSQL"]



&#x20;   A --> B

&#x20;   B -->|"POST /ai/parse-task + JWT"| TB1

&#x20;   TB1 --> C

&#x20;   C --> D

&#x20;   ENV -.->|"API key digunakan server"| D

&#x20;   D --> TB2

&#x20;   TB2 -->|"Request AI"| E

&#x20;   E -->|"Respons JSON"| TB2

&#x20;   TB2 --> F

&#x20;   F --> G

&#x20;   G --> H

&#x20;   H --> I

&#x20;   I --> J

&#x20;   J --> K

```



## 3. Penjelasan Alur Arsitektur



1\. Pengguna memasukkan deskripsi tugas melalui frontend React.

2\. Frontend mengirimkan deskripsi tersebut ke endpoint POST /ai/parse-task dengan menyertakan JWT.

3\. Backend NestJS memeriksa token autentikasi menggunakan JWT Guard dan memvalidasi input melalui DTO.

4\. Setelah input dinyatakan valid, AI Service mengirimkan deskripsi tugas ke Google Gemini API.

5\. Gemini mengolah teks dan menghasilkan data tugas dalam format JSON.

6\. Backend menerima respons AI, kemudian menjalankan fungsi normalize() untuk memeriksa setiap field dan memberikan nilai fallback apabila hasilnya tidak sesuai.

7\. Backend mengirimkan hasil yang sudah dinormalisasi kembali ke frontend.

8\. Frontend mengisi form tugas menggunakan hasil AI sebagai draf.

9\. Pengguna dapat memeriksa dan mengubah informasi sebelum menekan tombol Simpan.

10\. Setelah dikonfirmasi, data dikirim melalui endpoint POST /tasks untuk disimpan ke PostgreSQL.



## 4. Trust Boundary



Dalam arsitektur ini terdapat dua trust boundary.



\*\*Trust Boundary 1 - Frontend dan Backend\*\*



Data yang berasal dari browser dianggap sebagai input yang tidak tepercaya. Oleh karena itu, backend harus memeriksa autentikasi JWT dan melakukan validasi input sebelum memproses permintaan pengguna.



\*\*Trust Boundary 2 - Backend dan Provider AI\*\*



Google Gemini merupakan layanan pihak ketiga. Data yang dikirim ke layanan AI dan respons yang diterima harus diperlakukan dengan hati-hati. Backend tidak langsung mempercayai hasil AI, tetapi memeriksa kembali setiap field menggunakan fungsi normalize().



## 5. Penyimpanan API Key



API key Google Gemini disimpan pada file .env di dalam folder studyflow-backend dengan nama GEMINI\_API\_KEY.



API key hanya digunakan oleh backend NestJS ketika melakukan komunikasi dengan Google Gemini API. API key tidak boleh ditulis langsung pada source code frontend, dikirim ke browser, maupun disimpan di database.



File .env juga tidak dimasukkan ke repository GitHub untuk menjaga kerahasiaan kredensial.



## 6. Input Pengguna dan Output Terstruktur



Input pengguna berupa deskripsi tugas dalam bentuk teks bebas.



Contoh input:



"Buatkan tugas laporan praktikum basis data untuk mata kuliah Basis Data, dikumpulkan tanggal 15 Januari 2027 dengan prioritas tinggi."



AI mengubah informasi tersebut menjadi data terstruktur seperti berikut:



```json

{

&#x20; "title": "Laporan Praktikum Basis Data",

&#x20; "course": "Basis Data",

&#x20; "deadline": "2027-01-15",

&#x20; "priority": "Tinggi"

}

```



Data tersebut mengikuti struktur form tugas yang sudah tersedia pada aplikasi StudyFlow.



Status tugas tidak ditentukan oleh AI. Status awal tetap menggunakan nilai default "Belum dikerjakan".



## 7. Human-in-the-Loop



Hasil yang diberikan AI hanya digunakan untuk mengisi form sebagai draf. AI tidak memiliki kewenangan untuk langsung menyimpan data ke database.



Pengguna tetap harus memeriksa dan mengonfirmasi informasi yang dihasilkan AI dengan menekan tombol Simpan. Dengan demikian, pengguna tetap memiliki kendali atas data yang akan disimpan ke dalam aplikasi StudyFlow.
