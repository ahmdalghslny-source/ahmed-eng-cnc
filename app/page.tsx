"use client";

import { useEffect, useState } from "react";

type MediaType = "image" | "video";
type SubType = "new" | "used" | "spare";

type Category = {
  name: string;
  image: string;
};

type Ad = {
  id: number;
  title: string;
  price: string;
  city: string;
  category: string;
  type: SubType;
  desc: string;
  media: string;
  mediaType: MediaType;
  views: number;
  likes: number;
  comments: string[];
};

const ADMIN_CODE = "8989";
const STORAGE = "ahmed_eng_cnc_full_system";

const defaultCategories: Category[] = [
  {
    name: "CNC",
    image:
      "https://images.unsplash.com/photo-1565043666747-69f6646db940?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Fiber Laser",
    image:
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "PVC",
    image:
      "https://images.unsplash.com/photo-1581092919535-7146ff1a5902?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Sliding Saw",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Balloon Press",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "مكائن عربي",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Home() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [categories, setCategories] = useState<Category[]>(defaultCategories);
  const [ads, setAds] = useState<Ad[]>([]);
  const [activeCategory, setActiveCategory] = useState("CNC");
  const [activeType, setActiveType] = useState<SubType>("new");
  const [showForm, setShowForm] = useState(false);
  const [commentText, setCommentText] = useState<Record<number, string>>({});

  const [phone, setPhone] = useState("07508435931");
  const [address, setAddress] = useState("أربيل - صناعة جنوبي");
  const [services, setServices] = useState(
    "صيانة CNC، فايبر ليزر، PVC، منشار سلايد، بالون بريس، مكائن عربي، درايفرات، سيرفو، انفرترات، لوحات كهرباء، تنصيب وتشغيل وتجديد المكائن."
  );
  const [about, setAbout] = useState(
    "Ahmed Eng CNC منصة احترافية لصيانة وبيع وشراء المكائن الصناعية وقطع الغيار في العراق. نعمل بخبرة ميدانية حقيقية ونقدم حلول صيانة وتشغيل وتنصيب للمصانع والورش."
  );

  const [form, setForm] = useState({
    title: "",
    price: "",
    city: "Erbil",
    category: "CNC",
    type: "new" as SubType,
    desc: "",
    media: "",
    mediaType: "image" as MediaType,
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setIsAdmin(params.get("admin") === ADMIN_CODE);

    const saved = localStorage.getItem(STORAGE);
    if (saved) {
      const data = JSON.parse(saved);
      setCategories(data.categories || defaultCategories);
      setAds(data.ads || []);
      setPhone(data.phone || "07508435931");
      setAddress(data.address || "أربيل - صناعة جنوبي");
      setServices(data.services || services);
      setAbout(data.about || about);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE,
      JSON.stringify({ categories, ads, phone, address, services, about })
    );
  }, [categories, ads, phone, address, services, about]);

  const filteredAds = ads.filter(
    (ad) => ad.category === activeCategory && ad.type === activeType
  );

  function labelType(type: SubType) {
    if (type === "new") return "جديد";
    if (type === "used") return "مستخدم";
    return "قطع الغيار";
  }

  function openAddHere(category: string, type: SubType) {
    setForm({
      title: "",
      price: "",
      city: "Erbil",
      category,
      type,
      desc: "",
      media: "",
      mediaType: "image",
    });
    setShowForm(true);
  }

  function handleMedia(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    const mediaType: MediaType = file.type.startsWith("video") ? "video" : "image";

    reader.onload = () => {
      setForm({ ...form, media: String(reader.result), mediaType });
    };

    reader.readAsDataURL(file);
  }

  function handleCategoryImage(categoryName: string, file?: File) {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setCategories(
        categories.map((cat) =>
          cat.name === categoryName
            ? { ...cat, image: String(reader.result) }
            : cat
        )
      );
    };
    reader.readAsDataURL(file);
  }

  function publishAd() {
    if (!form.title.trim()) {
      alert("اكتب اسم الإعلان");
      return;
    }

    const categoryImage =
      categories.find((c) => c.name === form.category)?.image || "";

    const newAd: Ad = {
      id: Date.now(),
      title: form.title,
      price: form.price,
      city: form.city,
      category: form.category,
      type: form.type,
      desc: form.desc,
      media: form.media || categoryImage,
      mediaType: form.media ? form.mediaType : "image",
      views: 1500 + Math.floor(Math.random() * 700),
      likes: Math.floor(Math.random() * 45),
      comments: [],
    };

    setAds([newAd, ...ads]);
    setActiveCategory(form.category);
    setActiveType(form.type);
    setShowForm(false);
  }

  function likeAd(id: number) {
    setAds(ads.map((ad) => (ad.id === id ? { ...ad, likes: ad.likes + 1 } : ad)));
  }

  function addComment(id: number) {
    const comment = commentText[id]?.trim();
    if (!comment) return;

    setAds(
      ads.map((ad) =>
        ad.id === id ? { ...ad, comments: [...ad.comments, comment] } : ad
      )
    );
    setCommentText({ ...commentText, [id]: "" });
  }

  function deleteAd(id: number) {
    if (confirm("تأكيد حذف الإعلان؟")) {
      setAds(ads.filter((ad) => ad.id !== id));
    }
  }

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden" dir="rtl">
      <section className="relative min-h-screen flex items-center justify-center text-center px-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1e3a8a55,transparent_45%),linear-gradient(135deg,#000,#050505,#111827)]" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/20 blur-3xl rounded-full" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-500/20 blur-3xl rounded-full" />

        <div className="relative z-10 max-w-6xl w-full">
          {isAdmin && (
            <div className="mb-6 inline-block rounded-full border border-green-400/40 px-6 py-2 text-green-300">
              وضع الأدمن مفعل
            </div>
          )}

          <h1 className="text-5xl md:text-8xl font-black tracking-tight">
            Ahmed Eng <span className="text-blue-500">CNC</span>
          </h1>

          <p className="mt-6 text-xl md:text-3xl text-gray-300 font-semibold">
            صيانة • بيع • شراء • مكائن صناعية • قطع غيار
          </p>

          <p className="mt-4 text-lg text-gray-400">{address}</p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/964${phone.replace(/^0/, "")}`}
              target="_blank"
              className="rounded-2xl bg-green-500 px-8 py-4 text-lg font-bold hover:bg-green-600"
            >
              واتساب مباشر
            </a>

            <a
              href="#sections"
              className="rounded-2xl bg-blue-600 px-8 py-4 text-lg font-bold hover:bg-blue-700"
            >
              الأقسام
            </a>

            <a
              href="#services"
              className="rounded-2xl border border-white/30 px-8 py-4 text-lg font-bold hover:bg-white hover:text-black"
            >
              خدمات الصيانة
            </a>
          </div>
        </div>
      </section>

      <section id="sections" className="px-6 py-24 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-5xl font-black text-orange-400">
            الأقسام الرئيسية
          </h2>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 hover:border-blue-500 transition"
              >
                <img src={cat.image} className="h-64 w-full object-cover" />

                <div className="p-6 text-center">
                  <h3 className="text-3xl font-black">{cat.name}</h3>

                  {isAdmin && (
                    <label className="mt-5 block cursor-pointer rounded-xl bg-blue-600 px-4 py-3 font-bold hover:bg-blue-700">
                      تبديل صورة القسم
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleCategoryImage(cat.name, e.target.files?.[0])
                        }
                      />
                    </label>
                  )}

                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {(["new", "used", "spare"] as SubType[]).map((type) => (
                      <button
                        key={type}
                        onClick={() => {
                          setActiveCategory(cat.name);
                          setActiveType(type);
                          document
                            .getElementById("ads")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="rounded-xl bg-white/5 p-3 hover:bg-orange-500 font-bold"
                      >
                        {labelType(type)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ads" className="px-6 py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-5xl font-black text-blue-400">
              {activeCategory}
            </h2>
            <p className="mt-3 text-2xl text-orange-400">
              {labelType(activeType)}
            </p>

            {isAdmin && (
              <button
                onClick={() => openAddHere(activeCategory, activeType)}
                className="mt-8 rounded-2xl bg-orange-500 px-8 py-4 text-lg font-black hover:bg-orange-600"
              >
                + إضافة هنا
              </button>
            )}
          </div>

          {filteredAds.length === 0 ? (
            <p className="text-center text-gray-500 mt-12">
              لا توجد منشورات داخل هذا القسم حالياً.
            </p>
          ) : (
            <div className="mt-14 grid md:grid-cols-3 gap-8">
              {filteredAds.map((ad) => (
                <div
                  key={ad.id}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-black shadow-2xl hover:border-orange-500"
                >
                  {ad.mediaType === "video" ? (
                    <video src={ad.media} controls className="w-full h-72 object-cover" />
                  ) : (
                    <img src={ad.media} className="w-full h-72 object-cover" />
                  )}

                  <div className="p-7">
                    <div className="flex gap-2 mb-4">
                      <span className="px-4 py-2 rounded-full bg-blue-500/20 text-blue-400 text-sm font-bold">
                        {ad.category}
                      </span>
                      <span className="px-4 py-2 rounded-full bg-orange-500/20 text-orange-400 text-sm font-bold">
                        {labelType(ad.type)}
                      </span>
                    </div>

                    <h3 className="text-3xl font-black">{ad.title}</h3>

                    <div className="mt-5 flex justify-between gap-3">
                      <span className="text-orange-400 text-2xl font-black">
                        {ad.price || "السعر عند الاتصال"}
                      </span>
                      <span className="text-gray-400">📍 {ad.city}</span>
                    </div>

                    <p className="mt-5 text-gray-300 leading-7">{ad.desc}</p>

                    <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                      <div className="rounded-xl bg-white/5 p-3">
                        👁️ {ad.views.toLocaleString()}
                        <br />
                        <span className="text-xs text-gray-400">مشاهدة</span>
                      </div>

                      <button
                        onClick={() => likeAd(ad.id)}
                        className="rounded-xl bg-pink-500/20 p-3 text-pink-400 hover:bg-pink-500 hover:text-white"
                      >
                        ❤️ {ad.likes}
                        <br />
                        <span className="text-xs">إعجاب</span>
                      </button>

                      <div className="rounded-xl bg-blue-500/20 p-3 text-blue-400">
                        💬 {ad.comments.length}
                        <br />
                        <span className="text-xs">تعليق</span>
                      </div>
                    </div>

                    <div className="mt-5 flex gap-2">
                      <input
                        placeholder="اكتب تعليق"
                        value={commentText[ad.id] || ""}
                        onChange={(e) =>
                          setCommentText({
                            ...commentText,
                            [ad.id]: e.target.value,
                          })
                        }
                        className="flex-1 p-3 rounded-xl bg-zinc-900 border border-white/10 outline-none"
                      />

                      <button
                        onClick={() => addComment(ad.id)}
                        className="px-4 rounded-xl bg-blue-600 hover:bg-blue-700 font-bold"
                      >
                        نشر
                      </button>
                    </div>

                    <div className="mt-4 space-y-2">
                      {ad.comments.map((comment, index) => (
                        <div
                          key={index}
                          className="rounded-xl bg-white/5 border border-white/10 p-3 text-sm text-gray-300"
                        >
                          💬 {comment}
                        </div>
                      ))}
                    </div>

                    <a
                      href={`https://wa.me/964${phone.replace(/^0/, "")}?text=${encodeURIComponent(
                        `مرحبا مهندس أحمد، أريد أستفسر عن: ${ad.title}`
                      )}`}
                      target="_blank"
                      className="mt-7 block w-full text-center py-4 rounded-2xl bg-green-500 hover:bg-green-600 font-black"
                    >
                      استفسار واتساب
                    </a>

                    {isAdmin && (
                      <button
                        onClick={() => deleteAd(ad.id)}
                        className="mt-3 block w-full py-3 rounded-2xl bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white font-bold"
                      >
                        حذف الإعلان
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="services" className="px-6 py-24 bg-black">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-black text-green-400">
            خدمات الصيانة
          </h2>

          {isAdmin ? (
            <textarea
              value={services}
              onChange={(e) => setServices(e.target.value)}
              className="mt-8 w-full min-h-48 rounded-3xl bg-zinc-950 border border-white/10 p-6 text-xl text-gray-200"
            />
          ) : (
            <p className="mt-8 text-2xl leading-loose text-gray-300">
              {services}
            </p>
          )}
        </div>
      </section>

      <section className="px-6 py-24 bg-zinc-950">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-black text-orange-400">من نحن</h2>

          {isAdmin ? (
            <textarea
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              className="mt-8 w-full min-h-48 rounded-3xl bg-black border border-white/10 p-6 text-xl text-gray-200"
            />
          ) : (
            <p className="mt-8 text-2xl leading-loose text-gray-300">
              {about}
            </p>
          )}

          {isAdmin && (
            <div className="mt-10 grid md:grid-cols-2 gap-5">
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="rounded-2xl bg-black border border-white/10 p-4"
                placeholder="رقم الهاتف"
              />
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="rounded-2xl bg-black border border-white/10 p-4"
                placeholder="العنوان"
              />
            </div>
          )}
        </div>
      </section>

      {showForm && isAdmin && (
        <section className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 bg-zinc-950 p-8">
            <h2 className="text-4xl font-black text-orange-400 mb-8 text-center">
              إضافة داخل {form.category} / {labelType(form.type)}
            </h2>

            <div className="grid md:grid-cols-2 gap-5">
              <input
                placeholder="اسم المكينة أو القطعة"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="p-4 rounded-xl bg-black border border-white/10 outline-none"
              />

              <input
                placeholder="السعر"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="p-4 rounded-xl bg-black border border-white/10 outline-none"
              />

              <input
                placeholder="المحافظة / الموقع"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="p-4 rounded-xl bg-black border border-white/10 outline-none"
              />

              <input
                type="file"
                accept="image/*,video/*"
                capture="environment"
                onChange={handleMedia}
                className="p-4 rounded-xl bg-black border border-white/10"
              />
            </div>

            <textarea
              placeholder="الوصف"
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
              className="mt-5 w-full min-h-32 p-4 rounded-xl bg-black border border-white/10 outline-none"
            />

            {form.media &&
              (form.mediaType === "video" ? (
                <video
                  src={form.media}
                  controls
                  className="mt-5 w-full h-72 object-cover rounded-2xl"
                />
              ) : (
                <img
                  src={form.media}
                  className="mt-5 w-full h-72 object-cover rounded-2xl"
                />
              ))}

            <div className="mt-8 flex gap-4 justify-center">
              <button
                onClick={publishAd}
                className="px-10 py-4 rounded-2xl bg-green-500 hover:bg-green-600 font-black"
              >
                نشر
              </button>

              <button
                onClick={() => setShowForm(false)}
                className="px-10 py-4 rounded-2xl bg-zinc-800 hover:bg-zinc-700 font-black"
              >
                إلغاء
              </button>
            </div>
          </div>
        </section>
      )}

      <footer className="border-t border-white/10 bg-black px-6 py-10 text-center">
        <h2 className="text-3xl font-black text-blue-500">Ahmed Eng CNC</h2>
        <p className="mt-4 text-gray-400">
          Machine Service & Industrial Solutions
        </p>
        <p className="mt-4 text-white font-bold">📞 {phone}</p>
        <p className="mt-2 text-gray-500">{address}</p>
      </footer>
    </main>
  );
}