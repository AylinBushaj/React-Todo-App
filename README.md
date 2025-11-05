# 📝 React Todo App (Vite)

Bu proje, **React** ve **Vite** kullanılarak oluşturulmuş modern bir **To-Do (Yapılacaklar Listesi)** uygulamasıdır.  
Uygulama, klasik [TodoMVC](https://todomvc.com/) yapısını temel alır ve React bileşen yapısıyla yeniden inşa edilmiştir.  
Yeni görev ekleyebilir, tamamlananları işaretleyebilir, filtreleyebilir ve silebilirsiniz.  

---

## 🚀 Özellikler

- ➕ Yeni görev ekleme  
- ✅ Görev tamamlama / geri alma  
- ❌ Görev silme  
- 🧹 Tamamlanmış görevleri temizleme  
- 🔘 “Hepsini tamamla” seçeneği  
- 🔍 Filtreleme (All / Active / Completed)  
- ⚡️ Vite ile hızlı geliştirme ortamı  

---

## 🧰 Kullanılan Teknolojiler

| Teknoloji | Açıklama |
|------------|-----------|
| [React](https://react.dev/) | Bileşen tabanlı kullanıcı arayüzü |
| [Vite](https://vitejs.dev/) | Hızlı geliştirme ve derleme ortamı |
| [JavaScript (ES6+)](https://developer.mozilla.org/tr/docs/Web/JavaScript) | İşlevsellik ve mantık |
| [CSS / TodoMVC Theme](https://todomvc.com/) | Arayüz tasarımı ve stiller |

---

## 📂 Proje Yapısı


📁 todoapp/
│
├── 📁 src/
│ ├── 📁 components/
│ │ ├── TodoItem.jsx # Tek bir görevi temsil eder
│ │ └── TodoList.jsx # Görev listesini render eder
│ ├── App.jsx # Uygulamanın ana bileşeni
│ ├── main.jsx # React uygulamasını DOM'a bağlar
│ └── index.css / App.css # Uygulama stilleri
│
├── index.html
├── package.json
├── vite.config.js
└── README.md


---

## ⚙️ Kurulum ve Çalıştırma

### 1️⃣ Projeyi Klonla
```bash
git clone https://github.com/kullaniciadi/todoapp.git
cd todoapp
npm install
npm run dev

````


