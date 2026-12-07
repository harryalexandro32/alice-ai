# Tanya jawab teknis ventilasi: konsultan MEP dan vendor GFAN

Sumber: percakapan ChatGPT yang dibagikan pemilik, 7 Desember 2026
(https://chatgpt.com/share/6b161491-7d5c-83ec-9627-da2f764e62a2), judul "Pertanyaan Teknis HVAC".
Isinya saran umum HVAC untuk melatih tim GFAN menghadapi konsultan MEP, BUKAN data produk GFAN:
angka static pressure, jadwal maintenance, dan ACH di sini adalah acuan awal, bukan spesifikasi
produk. Ringkasan yang dipakai bot ada di `notes` src/business/gfan/profile.ts (bagian
PENGETAHUAN TEKNIS VENTILASI). Teks jawaban disalin apa adanya; hanya markup widget yang dibuang.

## Pertanyaan 1

> Tolong siapkan
> Pertanyaan2 kritis teknis tentang exhaust fan atau hal hvac dari konsultan ke vendor exhaust fan seperti gfan

Saya siapkan dari sudut pandang **MEP Consultant yang sedang menguji kompetensi vendor exhaust fan seperti GFAN**.

Tujuannya bukan sekadar menjawab spesifikasi produk, tetapi menunjukkan bahwa GFAN memahami engineering, HVAC design, airflow calculation, static pressure, noise, energy efficiency, hingga commissioning.

Ini penting karena GFAN ingin diposisikan bukan hanya sebagai penjual exhaust fan, tetapi sebagai **Ventilation & Airflow Specialist** yang bisa menjadi pilihan dan direkomendasikan konsultan MEP.

### 1. Technical questions – Exhaust fan

Berikut pertanyaan kritis yang mungkin dilontarkan konsultan kepada vendor.

#### A. Airflow & capacity

[Critical]

1. How do you determine the required airflow for a particular space?
- Bagaimana menentukan kebutuhan airflow suatu ruangan?
2. Do you calculate airflow based on ACH or actual heat and pollutant loads?
3. What is the difference between nominal airflow and actual operating airflow?
4. Is your stated airflow measured under free-air conditions or at a specific static pressure?
5. How do you ensure sufficient air replacement when installing exhaust fans?
6. How do you calculate the required number of exhaust fans for an industrial facility?
7. How do you account for air leakage and existing ventilation openings?

**Hal yang harus dikuasai GFAN:**
- CMH (m³/h)
- CFM
- Air Changes per Hour (ACH)
- Room volume
- Fresh air replacement
- Air balance

#### B. Static pressure & fan performance

[Critical]

1. What is the maximum static pressure of your exhaust fan?
2. Do you provide a fan performance curve?
3. How does airflow change when static pressure increases?
4. Can your axial fan operate with ducting?
5. When would you recommend an axial fan instead of a centrifugal fan?
6. How do you calculate system resistance?
7. What happens if the fan operates outside its recommended performance range?

**Ini pertanyaan yang sangat penting.**

Konsultan yang berpengalaman tidak hanya melihat kapasitas CMH.

Mereka ingin mengetahui apakah kapasitas tersebut masih tercapai ketika fan menghadapi hambatan seperti:
- Ducting.
- Louvers.
- Filters.
- Backdraft dampers.
- Elbows.
- Long duct installations.

GFAN harus mampu menunjukkan fan curve yang memperlihatkan hubungan antara airflow dan static pressure.

#### C. Motor & electrical specification

1. What type of motor do you use?
2. Is the motor IE2, IE3, or IE4 efficiency class?
3. What is the motor insulation class?
4. What is the IP protection rating?
5. Is the motor suitable for continuous operation?
6. What is the rated current and starting current?
7. Can the fan operate with a VFD?
8. What is the expected motor lifespan?
9. Is thermal overload protection included?

**Dokumen yang perlu disiapkan:**
- Motor datasheet.
- Electrical wiring diagram.
- IP rating.
- Insulation class.
- Power consumption.
- Motor efficiency.

#### D. Noise & vibration

1. What is the sound pressure level (dB) at a specified distance?
2. Is the noise measurement conducted under free-field conditions?
3. What is the fan vibration level?
4. Do you provide vibration isolators?
5. How do you minimize noise transmission through ducting?
6. Is acoustic treatment required for this installation?

#### E. Material & durability

1. What material is used for the fan blade?
2. Is the blade made from aluminium, galvanized steel, or FRP?
3. What is the corrosion resistance?
4. Is the fan suitable for high-humidity environments?
5. Can it withstand industrial dust exposure?
6. What is the operating temperature range?
7. Is the casing suitable for outdoor installation?
8. What is the expected service life?

---

### 2. Advanced HVAC questions

Ini level pertanyaan yang lebih tinggi. Biasanya muncul ketika konsultan membahas sistem ventilasi secara keseluruhan, bukan hanya produk fan.

[Advanced engineering]

| Pertanyaan konsultan | Hal yang diuji |
|---|---|
| How do you calculate the ventilation rate? | Perhitungan ventilasi |
| How do you determine fresh air requirements? | Fresh air calculation |
| How do you prevent short-circuit airflow? | Distribusi udara |
| How do you maintain negative pressure? | Pressure control |
| How do you ensure uniform air distribution? | Airflow design |
| How do you calculate heat removal? | Heat load |
| How do you prevent stagnant air zones? | Air circulation |
| How do you coordinate exhaust and fresh air systems? | Air balancing |
| How do you handle high-temperature environments? | Industrial ventilation |
| How do you optimize energy consumption? | Energy efficiency |

### 3. Pertanyaan yang lebih spesifik untuk menguji GFAN

Ini pertanyaan yang berpotensi membuat vendor yang hanya menjual produk kesulitan menjawab.

**1. Your fan is rated at 18,000 CMH. Is that the actual airflow after installation?**

Jawaban ideal:

"18,000 CMH is the nominal airflow under specified test conditions. The actual operating airflow depends on the system resistance and installation conditions. We evaluate the fan performance against the required static pressure."

**2. Why should we use your axial fan instead of a centrifugal fan?**

Jawaban ideal:

"It depends on the application. Axial fans are generally suitable for high-volume airflow with relatively low system resistance, while centrifugal fans are more suitable for applications requiring higher static pressure."

**3. How do you ensure that exhaust air is properly replaced by fresh air?**

Jawaban ideal:

"We evaluate the overall ventilation system, including exhaust capacity, fresh air openings, air distribution and pressure balance. Exhaust capacity alone does not guarantee effective ventilation."

**4. Can you guarantee the required airflow at the actual installation point?**

Jawaban ideal:

"We can evaluate the system design, fan curve and installation conditions to select the appropriate equipment. Actual performance can then be verified through airflow measurement during commissioning."

**5. What happens if we install too many exhaust fans?**

Jawaban ideal:

"Excessive exhaust capacity can create unwanted negative pressure, increase infiltration, affect indoor comfort and increase energy consumption. Proper ventilation balancing is essential."

### 4. Pertanyaan tentang standar dan compliance

Konsultan MEP juga bisa menguji pemahaman standar.

| Standard | Kegunaan |
|---|---|
| AMCA 210 | Fan aerodynamic performance testing |
| AMCA 300 | Fan sound testing |
| ISO 5801 | Fan performance testing |
| ISO 1940 | Rotor balancing |
| IEC 60034 | Rotating electrical machines |
| IEC 60529 | IP protection rating |
| ASHRAE 62.1 | Ventilation for acceptable indoor air quality |
| ASHRAE 55 | Thermal environmental conditions |
| SMACNA | HVAC duct construction standards |

Catatan: Jangan mengklaim produk certified terhadap standar tertentu hanya karena desainnya mengikuti standar tersebut. Harus ada bukti pengujian atau sertifikasi yang sesuai.

---

### 5. Simulasi technical interview: Konsultan vs GFAN

Berikut simulasi pertanyaan yang lebih realistis dalam meeting proyek.

**MEP Consultant**
[Challenging]

"Your exhaust fan has a capacity of 18,000 CMH. How can you prove that it will deliver the required airflow?"

**GFAN – Recommended answer**
[Engineering response]

"We would first review the required airflow and system resistance. Then we match the operating point with the fan performance curve. If required, we can verify the actual airflow through field measurement during commissioning."

**MEP Consultant**

"What if the actual airflow is lower than the design requirement?"

**GFAN – Recommended answer**

"We would investigate the system resistance, installation conditions, duct configuration and fresh air restrictions. Based on the findings, we can recommend fan adjustment, duct modification or alternative fan selection."

**MEP Consultant**

"Why should we specify GFAN in our MEP project?"

**GFAN – Recommended answer**

"GFAN provides more than ventilation equipment. We support the selection process, airflow calculations, product recommendations and technical coordination to ensure the proposed ventilation solution meets the project's requirements."

### 6. Technical knowledge yang wajib dikuasai tim GFAN

Saya akan membagi menjadi tiga tingkat kompetensi.

| Level | Kompetensi |
|---|---|
| Basic | CMH, CFM, ACH, motor, watt, RPM |
| Intermediate | Static pressure, fan curve, duct resistance, air balancing |
| Advanced | Heat load, ventilation design, pressure differential, commissioning |

#### 7. Saya ingin GFAN naik kelas

Menurut saya, ada perbedaan besar antara tiga positioning berikut:

LEVEL 1
**Exhaust Fan Supplier**

Menjual produk berdasarkan ukuran, watt, RPM dan CMH.

LEVEL 2
**Ventilation Solution Provider**

Mampu menghitung kebutuhan airflow dan memberikan rekomendasi produk berdasarkan aplikasi.

LEVEL 3 – TARGET GFAN
**Airflow & Ventilation Engineering Specialist**

Mampu membantu konsultan MEP dari tahap design, equipment selection, technical submittal, installation hingga commissioning.

#### 8. Rekomendasi saya: kita buat GFAN Consultant Technical Training

Saya sarankan kita lanjutkan menjadi materi training internal sekaligus persiapan menghadapi technical meeting dengan konsultan.

Materi yang diusulkan:

1. **Airflow calculation & ACH**: menghitung kebutuhan CMH berdasarkan volume, ACH dan aplikasi.
2. **Fan curve & static pressure**: membaca kurva performa dan menentukan operating point.
3. **Axial vs centrifugal fan**: kapan menggunakan masing-masing jenis fan.
4. **Fresh air & air balancing**: memastikan udara masuk dan keluar seimbang.
5. **Industrial ventilation design**: pabrik, gudang, workshop, restoran dan padel court.
6. **Motor, electrical & protection**: spesifikasi motor, IP, insulation, VFD dan proteksi.
7. **Technical submittal & commissioning**: dokumen engineering dan pengukuran aktual.

Target akhirnya: ketika konsultan MEP bertanya secara teknis, tim GFAN tidak sekadar menjawab spesifikasi produk, tetapi bisa berdiskusi setara dengan engineer konsultan.

## Pertanyaan 2

> Pake bahasa aja, pertanyaan dan cara menjawabnya

Berikut saya buat dalam format **simulasi tanya jawab antara Konsultan MEP dengan Vendor GFAN**. Pertanyaannya menggunakan bahasa Indonesia, disertai contoh jawaban profesional yang seharusnya diberikan tim GFAN.

Fokusnya adalah pertanyaan kritis yang sering muncul saat presentasi produk, tender, technical meeting, dan proses approval material.

### 1. Kapasitas airflow dan perhitungan

**1. Bagaimana Anda menentukan kapasitas exhaust fan yang dibutuhkan untuk ruangan ini?**

**Cara menjawab:**

"Kami melihat beberapa faktor, antara lain dimensi ruangan, volume udara, fungsi ruangan, jumlah pergantian udara per jam (ACH), serta sumber panas atau polutan di dalam ruangan. Dari situ kami menentukan kebutuhan airflow dalam CMH."

**2. Apakah kapasitas 18.000 CMH merupakan kapasitas aktual setelah fan dipasang?**

**Cara menjawab:**

"Belum tentu. Angka tersebut merupakan kapasitas berdasarkan kondisi pengujian tertentu. Kapasitas aktual bergantung pada hambatan udara atau static pressure dari sistem instalasi. Karena itu, kami perlu melihat fan performance curve."

**3. Bagaimana menentukan jumlah exhaust fan yang dibutuhkan?**

**Cara menjawab:**

"Kami menghitung kebutuhan total airflow terlebih dahulu, kemudian membaginya dengan kapasitas kerja aktual masing-masing fan. Kami juga mempertimbangkan distribusi udara, posisi pemasangan dan kebutuhan fresh air."

**4. Apakah semakin besar CMH berarti semakin bagus exhaust fan?**

**Cara menjawab:**

"Tidak selalu. Kapasitas airflow harus disesuaikan dengan kebutuhan ruangan dan hambatan sistem. Fan dengan CMH besar belum tentu memberikan performa terbaik apabila tidak sesuai dengan karakteristik instalasinya."

**5. Apakah perhitungan airflow harus selalu menggunakan panjang × lebar × tinggi ruangan?**

**Cara menjawab:**

"Volume ruangan merupakan salah satu dasar perhitungan, khususnya untuk metode ACH. Namun, untuk aplikasi tertentu seperti pembuangan panas, asap, atau polutan, kami juga perlu mempertimbangkan beban panas dan sumber kontaminannya."

### 2. Static pressure dan fan performance

**6. Apa perbedaan axial fan dengan centrifugal fan?**

**Cara menjawab:**

"Axial fan umumnya digunakan untuk memindahkan volume udara besar dengan hambatan relatif rendah. Centrifugal fan lebih sesuai untuk sistem dengan hambatan atau kebutuhan tekanan statis yang lebih tinggi, misalnya instalasi ducting tertentu."

**7. Apakah axial fan bisa menggunakan ducting?**

**Cara menjawab:**

"Bisa, tetapi harus memperhatikan panjang ducting, jumlah belokan, filter dan hambatan lainnya. Kami akan memastikan titik kerja fan masih sesuai dengan kebutuhan airflow."

**8. Apa yang dimaksud static pressure?**

**Cara menjawab:**

"Static pressure adalah tekanan yang harus diatasi fan untuk mengalirkan udara melalui sistem. Semakin besar hambatan instalasi, semakin tinggi tekanan yang dibutuhkan dan umumnya airflow fan akan menurun."

**9. Bagaimana membuktikan kapasitas airflow yang ditawarkan?**

**Cara menjawab:**

"Kami mengacu pada fan performance curve dan data pengujian produk. Untuk verifikasi di lapangan, airflow juga dapat diukur menggunakan alat ukur seperti anemometer atau flow hood dengan metode pengukuran yang sesuai."

**10. Apakah fan dengan watt lebih besar otomatis memiliki airflow lebih besar?**

**Cara menjawab:**

"Tidak. Watt menunjukkan konsumsi daya listrik, bukan kapasitas airflow secara langsung. Performa juga dipengaruhi desain blade, diameter, RPM, motor dan karakteristik aerodinamis fan."

### 3. Fresh air dan sirkulasi udara

**11. Kalau kita memasang 10 exhaust fan, apakah otomatis udara ruangan menjadi lebih sejuk?**

**Cara menjawab:**

"Tidak otomatis. Exhaust fan berfungsi membuang udara dari dalam ruangan. Harus tersedia jalur masuk udara pengganti atau fresh air yang cukup. Selain itu, temperatur udara luar juga memengaruhi hasil pendinginan."

**12. Bagaimana menentukan posisi exhaust fan yang benar?**

**Cara menjawab:**

"Kami melihat sumber panas, arah pergerakan udara, posisi inlet fresh air dan potensi dead zone. Idealnya udara bergerak dari area masuk menuju area yang ingin dibuang, sehingga tidak terjadi short circuit airflow."

**13. Apa yang terjadi jika kapasitas exhaust lebih besar daripada fresh air yang masuk?**

**Cara menjawab:**

"Ruangan dapat mengalami tekanan negatif berlebihan. Dampaknya bisa berupa kesulitan membuka pintu, infiltrasi udara dari area yang tidak diinginkan, hingga terganggunya sistem HVAC lainnya."

**14. Apakah exhaust fan bisa menggantikan AC?**

**Cara menjawab:**

"Fungsinya berbeda. Exhaust fan membuang udara panas dan membantu pertukaran udara. AC berfungsi mengondisikan temperatur dan kelembapan. Untuk beberapa aplikasi industri, ventilasi mekanis sudah cukup membantu kenyamanan tanpa harus menggunakan AC, tetapi tergantung kondisi udara luar dan beban panas."

### 4. Motor, listrik dan spesifikasi

**15. Berapa konsumsi listrik aktual exhaust fan?**

**Cara menjawab:**

"Kami mengacu pada daya input motor sesuai spesifikasi produk. Konsumsi energi aktual dapat dihitung berdasarkan daya dan lama operasional. Untuk kebutuhan proyek, kami juga dapat memberikan data arus, tegangan dan spesifikasi motor."

**16. Apakah exhaust fan bisa beroperasi 24 jam nonstop?**

**Cara menjawab:**

"Tergantung desain motor dan rating operasionalnya. Kami akan merekomendasikan tipe yang memang dirancang untuk continuous operation, dengan mempertimbangkan temperatur lingkungan dan kondisi instalasi."

**17. Apa arti IP rating pada motor?**

**Cara menjawab:**

"IP rating menunjukkan tingkat perlindungan enclosure terhadap masuknya benda padat dan air. Pemilihannya harus disesuaikan dengan lingkungan pemasangan, terutama area outdoor, lembap atau berdebu."

**18. Apakah exhaust fan bisa menggunakan inverter atau VFD?**

**Cara menjawab:**

"Bisa untuk motor dan sistem pengendalian yang kompatibel. Namun, kami perlu memeriksa jenis motor, karakteristik kontrol dan batas frekuensi operasional yang diizinkan."

### 5. Material, ketahanan dan maintenance

**19. Apa perbedaan blade aluminium, galvanized steel dan FRP?**

**Cara menjawab:**

"Ketiganya memiliki karakteristik berbeda. Aluminium relatif ringan, galvanized steel memiliki kekuatan mekanis dan perlindungan korosi melalui lapisan zinc, sedangkan FRP memiliki ketahanan korosi yang baik dan bobot relatif ringan. Pemilihan bergantung pada lingkungan operasional."

**20. Bagaimana jika exhaust fan dipasang di area dengan kadar debu tinggi?**

**Cara menjawab:**

"Kami perlu mengevaluasi karakteristik debu, potensi penumpukan pada blade dan motor, serta kebutuhan maintenance. Jika debu bersifat mudah terbakar atau eksplosif, diperlukan evaluasi khusus dan fan dengan kesesuaian untuk area berbahaya."

**21. Seberapa sering exhaust fan harus dibersihkan?**

**Cara menjawab:**

"Tergantung lingkungan operasional. Area berdebu atau berminyak membutuhkan inspeksi lebih sering. Pembersihan blade dan pemeriksaan bearing, motor, serta baut pemasangan harus menjadi bagian dari preventive maintenance."

### 6. Pertanyaan jebakan dari konsultan

Ini bagian yang menurut saya paling penting untuk dilatih tim GFAN.

| Pertanyaan konsultan | Jawaban yang tepat |
|---|---|
| Kenapa kami harus memilih GFAN? | Kami memberikan dukungan pemilihan produk berdasarkan kebutuhan teknis, bukan hanya menjual kapasitas fan. |
| Apakah Anda menjamin airflow sesuai desain? | Kami dapat melakukan evaluasi berdasarkan fan curve dan kondisi instalasi, kemudian memverifikasi hasil melalui pengukuran lapangan. |
| Apakah produk Anda sudah bersertifikasi AMCA? | Kami akan menyampaikan sertifikasi dan dokumen pengujian yang benar-benar dimiliki produk. |
| Kenapa harga Anda lebih mahal? | Kami mengajak membandingkan spesifikasi, material, performa, efisiensi, garansi dan layanan teknis secara menyeluruh. |
| Berapa umur ekonomis produk? | Bergantung pada jam operasi, lingkungan, kualitas instalasi dan maintenance. Kami tidak menetapkan angka tanpa data pengujian yang mendukung. |
| Kalau fan tidak mencapai kapasitas yang diminta, bagaimana? | Kami melakukan evaluasi instalasi, hambatan sistem dan titik kerja fan untuk menentukan tindakan korektif. |

---

### 7. Lima pertanyaan yang wajib bisa dijawab tanpa ragu oleh tim GFAN

[Prioritas training]

1. Bagaimana menghitung kebutuhan CMH sebuah pabrik?
2. Apa perbedaan CMH free air dengan CMH pada static pressure tertentu?
3. Kapan menggunakan axial fan dan kapan centrifugal fan?
4. Bagaimana memastikan udara panas keluar dan fresh air masuk dengan benar?
5. Bagaimana membuktikan bahwa exhaust fan yang kami jual benar-benar menghasilkan airflow sesuai spesifikasi?

**Saran saya:** Jangan latih tim GFAN hanya untuk menghafal jawaban. Latih mereka memahami alasan teknis di balik jawaban tersebut.

Karena konsultan yang berpengalaman biasanya tidak berhenti di pertanyaan pertama. Mereka akan menggali lagi dengan pertanyaan lanjutan sampai terlihat apakah vendor benar-benar memahami engineering atau hanya menguasai katalog produk.

## Pertanyaan 3

> 1. Di range static pressure berapa centrifugal? Dan axial
> 2. Kalau pertanyaan mengenai star delta? Ac dc?
> 3. VFD / inverter itu apa?
> 4. Berapa lama butuh maintenance bersihin blade, motor dan lainnya? Sebutkan hari nya
> 5. Apa itu AMCA?
> 6. Bagaimana cara menghitung kebutuhan cmh pabrik?
> 7. ACH dan cmh free air sama?
> 8.

Saya jawab satu per satu dari sudut pandang teknis vendor GFAN ketika menghadapi konsultan MEP. Saya sertakan **angka acuan, penjelasan teknis, dan contoh cara menjawabnya** supaya tim GFAN tidak hanya hafal teori, tetapi bisa berdiskusi dengan engineer.

### 1. Pada range static pressure berapa menggunakan centrifugal dan axial fan?

Tidak ada batas angka yang mutlak untuk membedakan keduanya. Range saling tumpang tindih, tergantung desain blade, diameter, RPM dan tipe fan.

Sebagai panduan awal pemilihan:

| Jenis fan | Kisaran static pressure indikatif |
|---|---:|
| Axial propeller | 0–100 Pa |
| Axial tube / duct fan | 50–300 Pa |
| High-pressure axial fan | 200–500 Pa atau lebih |
| Centrifugal fan | 100–1.500 Pa atau lebih |

Angka tersebut merupakan kisaran indikatif untuk screening awal, bukan batas standar atau jaminan performa semua produk.

**Axial fan**

Udara bergerak sejajar dengan sumbu putaran blade. Cocok untuk volume udara besar dengan hambatan relatif rendah.

**Centrifugal fan**

Udara masuk melalui sisi impeller dan keluar secara radial. Cocok untuk sistem dengan hambatan lebih tinggi.

**Contoh pertanyaan konsultan:**

"Kalau ducting panjang 20 meter, apakah axial fan masih bisa digunakan?"

Cara menjawab:

"Bisa atau tidaknya tidak hanya ditentukan oleh panjang ducting. Kami perlu menghitung total pressure loss dari ducting, elbow, grille, damper dan komponen lainnya. Kemudian kami mencocokkan kebutuhan static pressure dengan fan performance curve."

**Catatan untuk GFAN:** Jangan langsung mengatakan axial hanya untuk tekanan rendah dan centrifugal untuk tekanan tinggi. Tunjukkan fan curve produk yang ditawarkan.

---

### 2. Star-Delta, AC dan DC itu apa?

Ini merupakan pertanyaan yang cukup umum dalam diskusi motor dan electrical engineering.

#### A. Star-Delta (Y-Δ)

Star-Delta adalah metode starting motor listrik 3 phase untuk mengurangi arus awal saat motor dinyalakan.

Ada dua konfigurasi:

- **Star (Y):** Motor mulai berputar dengan tegangan per lilitan lebih rendah.
- **Delta (Δ):** Setelah motor mencapai kondisi tertentu, rangkaian berpindah ke konfigurasi operasi delta.

Pada sistem tegangan 380 V, untuk motor yang memang dirancang beroperasi delta 380 V, tegangan lilitan saat starting star sekitar 220 V.

Keuntungan:
- Mengurangi starting current.
- Mengurangi voltage dip pada jaringan.
- Cocok untuk motor tertentu dengan enam terminal dan persyaratan nameplate yang sesuai.

Kekurangan:
- Starting torque hanya sekitar sepertiga direct-on-line (DOL).
- Ada perpindahan saat switching.
- Tidak cocok untuk semua aplikasi motor.

**Contoh pertanyaan konsultan:**

"Apakah exhaust fan GFAN menggunakan star-delta?"

Cara menjawab:

"Tergantung kapasitas motor dan kebutuhan sistem electrical proyek. Motor kecil umumnya dapat menggunakan DOL, sedangkan motor tertentu dengan kapasitas lebih besar dapat menggunakan star-delta atau metode starting lain sesuai spesifikasi motor dan desain panel."

Penting: Tidak semua motor besar wajib star-delta. Keputusan tergantung starting current, beban, jaringan dan rekomendasi pabrikan.

#### B. AC dan DC

**AC (Alternating Current)**

Arus bolak-balik. Umum digunakan untuk exhaust fan industri, baik 1 phase maupun 3 phase.

**DC (Direct Current)**

Arus searah. Umum ditemukan pada kipas elektronik dan motor BLDC dengan sistem elektronik pengendali.

Perbedaan penting:

| Parameter | AC | DC |
|---|---|---|
| Sumber listrik | AC | DC |
| Penggunaan | Motor industri umum | Elektronik, BLDC |
| Kontrol kecepatan | VFD untuk motor kompatibel | Controller sesuai motor |
| Aplikasi | Exhaust industri | Fan tertentu dan sistem khusus |

**Cara menjawab konsultan:**

"Sebagian besar exhaust fan industri menggunakan motor AC karena sesuai dengan sistem kelistrikan gedung dan industri. Untuk aplikasi tertentu, motor DC atau BLDC juga tersedia dengan karakteristik efisiensi dan kontrol yang berbeda."

---

### 3. Apa itu VFD / Inverter?

VFD adalah *Variable Frequency Drive*, perangkat elektronik yang mengatur kecepatan motor AC dengan mengubah frekuensi dan tegangan suplai motor.

Inverter dalam konteks motor industri sering digunakan sebagai sebutan untuk VFD.

Contoh:

Motor 4 pole pada 50 Hz memiliki kecepatan sinkron 1.500 RPM.

Jika frekuensi diturunkan menjadi 40 Hz, kecepatan sinkron menjadi 1.200 RPM.

Rumus:

`Ns = (120 × f) ÷ P`

Keterangan:
- Ns = kecepatan sinkron (RPM)
- f = frekuensi (Hz)
- P = jumlah kutub motor

Keuntungan VFD:
1. Mengatur kapasitas airflow.
2. Menghemat energi pada aplikasi yang sesuai.
3. Mengurangi starting current.
4. Mengatur tekanan ruangan.
5. Mengatur kebutuhan ventilasi berdasarkan temperatur atau sensor.

**Contoh pertanyaan konsultan:**

"Apakah exhaust fan GFAN bisa menggunakan inverter?"

Cara menjawab:

"Bisa apabila motor dan sistem kontrolnya kompatibel dengan VFD. Kami perlu memeriksa spesifikasi motor, jenis insulasi, metode pendinginan, rentang frekuensi dan batas RPM yang diizinkan pabrikan."

Poin penting: Jangan menjanjikan penghematan listrik tertentu tanpa mengetahui karakteristik sistem. Penurunan frekuensi tidak selalu menghasilkan penghematan sesuai hukum fan pada semua kondisi instalasi.

---

### 4. Berapa lama sekali exhaust fan harus maintenance dan dibersihkan?

Untuk GFAN, saya sarankan membuat jadwal preventive maintenance yang bisa dijadikan rekomendasi resmi kepada customer.

Berikut jadwal acuan untuk exhaust fan industri dalam lingkungan operasional normal.

[Rekomendasi jadwal PM]

| Komponen | Interval pemeriksaan / maintenance |
|---|---|
| Kondisi suara dan getaran | Setiap 7 hari |
| Kebersihan blade | Setiap 30 hari |
| Pemeriksaan baut dan mounting | Setiap 30 hari |
| Pemeriksaan motor | Setiap 30 hari |
| Pemeriksaan kabel dan terminal | Setiap 30 hari |
| Pemeriksaan bearing | Setiap 30 hari |
| Pembersihan casing dan grille | Setiap 30 hari |
| Pemeriksaan vibrasi lebih detail | Setiap 90 hari |
| Pemeriksaan kelistrikan menyeluruh | Setiap 90 hari |
| Evaluasi performa airflow | Setiap 180 hari |

**Catatan penting:** Ini jadwal rekomendasi awal, bukan interval wajib untuk semua produk. Lingkungan pabrik berdebu, berminyak atau korosif bisa membutuhkan maintenance lebih sering.

#### Penjelasan maintenance

**A. Blade (baling-baling)**

- Bersihkan debu yang menempel.
- Periksa apakah ada keretakan atau deformasi.
- Periksa penumpukan kotoran yang menyebabkan ketidakseimbangan.
- Periksa kekencangan baut blade.

**B. Motor**

- Bersihkan permukaan luar motor dan ventilasi pendingin.
- Periksa temperatur motor saat beroperasi.
- Periksa suara abnormal.
- Periksa arus listrik dan bandingkan dengan nameplate.
- Pastikan tidak ada air masuk ke motor.

**C. Bearing**

- Periksa suara dan getaran.
- Periksa temperatur bearing.
- Periksa pelumasan apabila bearing memang membutuhkan pelumasan.

Tidak semua bearing perlu diberi grease. Sealed bearing, misalnya, tidak boleh sembarangan dilumasi ulang.

**D. Electrical**

- Periksa terminal dan koneksi kabel.
- Periksa kondisi kontaktor dan overload relay.
- Periksa grounding.
- Pastikan tidak ada kabel yang mengalami overheating.

Semua pekerjaan inspeksi internal harus dilakukan setelah sumber listrik diisolasi dan prosedur keselamatan diterapkan.

**Pertanyaan konsultan:**

"Berapa lama umur exhaust fan dan bagaimana maintenance-nya?"

Cara menjawab:

"Umur operasional tergantung kualitas motor, kondisi lingkungan, jam kerja dan preventive maintenance. Kami merekomendasikan inspeksi rutin setiap minggu dan pemeriksaan serta pembersihan berkala setiap bulan, dengan penyesuaian berdasarkan kondisi aktual."

---

### 5. Apa itu AMCA?

AMCA adalah singkatan dari **Air Movement and Control Association International**.

AMCA merupakan organisasi industri internasional yang mengembangkan standar pengujian dan sertifikasi untuk peralatan air movement dan air control, termasuk fan, damper dan louver.

Dalam dunia HVAC, AMCA sangat penting karena berkaitan dengan pembuktian performa produk.

Ada beberapa standar yang perlu dikenal tim GFAN:

| Standar | Fungsi |
|---|---|
| AMCA 210 | Pengujian performa aerodinamis fan |
| AMCA 300 | Pengujian tingkat kebisingan fan |
| AMCA 204 | Kategori keseimbangan dan getaran fan |
| AMCA 500-D | Pengujian damper |

#### Apa itu AMCA Certified?

AMCA Certified Ratings Program merupakan program verifikasi independen terhadap rating performa produk yang dicakup oleh program tersebut.

Artinya, klaim performa yang disertifikasi tidak hanya berdasarkan pernyataan produsen.

**Pertanyaan konsultan:**

"Apakah exhaust fan GFAN sudah AMCA certified?"

Cara menjawab jika belum memiliki sertifikasi:

"Untuk produk yang kami tawarkan, kami dapat menyampaikan datasheet dan dokumen hasil pengujian yang tersedia. Kami tidak mengklaim AMCA certified apabila produk tersebut belum terdaftar dalam program sertifikasi AMCA."

**Saran saya:** GFAN perlu mulai membangun dokumentasi performa produk yang dapat dipertanggungjawabkan. Ini akan membantu saat menghadapi konsultan MEP dan tender proyek besar.

---

### 6. Bagaimana cara menghitung kebutuhan CMH untuk pabrik?

Ini salah satu kompetensi paling penting bagi GFAN.

Ada beberapa pendekatan, tetapi metode yang paling sederhana untuk estimasi awal adalah menggunakan ACH.

**Rumus:**

`CMH = P × L × T × ACH`

Keterangan:
- P = Panjang ruangan (meter)
- L = Lebar ruangan (meter)
- T = Tinggi ruangan (meter)
- ACH = Air Changes per Hour

#### Contoh kasus pabrik

Misalnya sebuah pabrik mempunyai dimensi:

- Panjang: 60 meter
- Lebar: 30 meter
- Tinggi: 10 meter

Volume ruangan:

`60 × 30 × 10 = 18.000 m³`

Misalkan kebutuhan desain awal menggunakan 6 ACH.

`18.000 × 6 = 108.000 CMH`

TOTAL KEBUTUHAN AIRFLOW
**108.000 CMH**
Untuk asumsi 6 ACH pada ruangan 18.000 m³

Misalnya menggunakan exhaust fan dengan kapasitas aktual 18.000 CMH:

`108.000 / 18.000 = 6`

**Dibutuhkan 6 unit exhaust fan.**

Tetapi ada hal yang harus diperhatikan:

**Apakah 6 ACH selalu cukup untuk pabrik? Tidak.**

Kebutuhan ACH bergantung pada:
- Jenis produksi.
- Jumlah mesin.
- Beban panas.
- Jumlah pekerja.
- Debu dan polutan.
- Proses kimia atau pembakaran.
- Kebutuhan fresh air.

Untuk pabrik yang memiliki sumber panas besar, kita mungkin perlu menghitung heat load dan kebutuhan pembuangan panas.

Untuk proses yang menghasilkan asap atau debu, bisa diperlukan local exhaust ventilation (LEV), bukan sekadar menghitung ACH seluruh ruangan.

**Pertanyaan konsultan:**

"Kenapa Anda menggunakan 6 ACH? Apa dasar perhitungannya?"

Cara menjawab:

"Angka 6 ACH merupakan asumsi desain awal untuk estimasi kebutuhan ventilasi. Nilai final harus ditentukan berdasarkan fungsi bangunan, proses produksi, beban panas, polutan dan standar yang berlaku. Kami tidak menggunakan satu angka ACH untuk semua jenis pabrik."

Ini jawaban yang jauh lebih profesional.

---

### 7. Apakah ACH dan CMH Free Air sama?

**Tidak sama. Keduanya merupakan parameter yang berbeda.**

| ACH | CMH Free Air |
|---|---|
| Air Changes per Hour | Cubic Meter per Hour |
| Satuan pergantian udara per jam | Satuan volume udara per jam |
| Menunjukkan berapa kali volume ruangan diganti | Menunjukkan kapasitas aliran udara |
| Dipengaruhi volume ruangan | Dipengaruhi performa fan dan kondisi pengujian |

Hubungannya:

`ACH = CMH ÷ Volume ruangan`

Contoh:

Volume pabrik = 10.000 m³.

Kapasitas airflow = 60.000 CMH.

`ACH = 60.000 / 10.000`

Hasilnya:

**6 ACH**

Artinya secara perhitungan volume, udara yang dialirkan setara dengan enam kali volume ruangan dalam satu jam.

#### Apa itu Free Air?

Free air adalah kondisi pengukuran kapasitas fan dengan hambatan eksternal yang sangat rendah atau mendekati nol static pressure.

Misalnya:

- Exhaust fan GFAN memiliki rating 18.000 CMH free air.
- Setelah dipasang, sistem memiliki hambatan 100 Pa.
- Airflow aktual mungkin turun menjadi 15.000 CMH.

Angka 15.000 CMH di atas hanya ilustrasi, bukan nilai yang bisa dipastikan tanpa fan curve.

Karena itu, konsultan biasanya akan bertanya:

"Apakah 18.000 CMH tersebut free air capacity atau operating airflow pada static pressure tertentu?"

Cara menjawab:

"18.000 CMH merupakan kapasitas pada kondisi pengujian yang tercantum di datasheet. Untuk mengetahui kapasitas aktual pada instalasi proyek, kami perlu mencocokkannya dengan fan performance curve pada static pressure yang dibutuhkan."

**Poin yang wajib diingat:** Jangan menggunakan angka free air sebagai angka aktual untuk menghitung jumlah fan proyek jika sistem instalasinya memiliki hambatan yang signifikan.

---

### 8. Pertanyaan nomor 8

Nomor 8 belum tertulis. Bisa ditambahkan nanti.

#### Ringkasan hafalan untuk tim GFAN

| Istilah | Arti sederhana |
|---|---|
| CMH | Kapasitas aliran udara per jam |
| CFM | Kapasitas aliran udara dalam cubic feet per minute |
| ACH | Pergantian udara per jam |
| Static Pressure | Tekanan yang harus diatasi fan |
| Free Air | Kapasitas fan pada hambatan eksternal mendekati nol |
| Axial Fan | Udara bergerak sejajar sumbu blade |
| Centrifugal Fan | Udara keluar secara radial dari impeller |
| Star-Delta | Metode starting motor 3 phase |
| AC | Arus bolak-balik |
| DC | Arus searah |
| VFD / Inverter | Pengatur kecepatan motor AC |
| AMCA | Organisasi standar pengujian dan sertifikasi fan |
| RPM | Putaran motor per menit |
| IP Rating | Tingkat perlindungan enclosure |
| DOL | Direct On Line, metode starting motor langsung |

**Satu hal yang ingin saya tekankan untuk GFAN:** Kompetensi paling penting bukan sekadar mengetahui jenis exhaust fan. Tim harus bisa menghubungkan kebutuhan ruangan → perhitungan CMH → pemilihan fan → static pressure → electrical → instalasi → commissioning.

Itulah yang membedakan vendor exhaust fan biasa dengan vendor yang memiliki kemampuan engineering HVAC.

