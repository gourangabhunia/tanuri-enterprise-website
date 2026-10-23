
import { useMemo, useState } from "react";
import { MessageCircle, Send, X, Search, Bot } from "lucide-react";

const PHONE = "919836548737";

const faqs = [
  {
    keywords: ["delivery", "shipping", "deliver", "pan india"],
    answer:
      "Tanusri Enterprise se delivery options aur availability ke baare mein pooch sakte hain. Exact delivery time confirm karne ke liye WhatsApp par enquiry karein.",
  },
  {
    keywords: ["price", "cost", "rate", "quotation", "bulk"],
    answer:
      "Product ki price aur bulk quotation ke liye humein WhatsApp par message karein. Hum bina confirm kiye koi price nahi batayenge.",
  },
  {
    keywords: ["payment", "order", "purchase"],
    answer:
      "Order aur payment details confirm karne ke liye Tanusri Enterprise team se WhatsApp par contact karein.",
  },
  {
    keywords: ["certificate", "certification", "standard"],
    answer:
      "Product certification aur applicable standards product ke hisaab se vary karte hain. Specific product ki certification team se confirm karein.",
  },
  {
    keywords: ["contact", "phone", "whatsapp", "human", "team", "support"],
    answer:
      "Aap neeche WhatsApp button se directly Tanusri Enterprise team se contact kar sakte hain.",
  },
];

function getReply(message, products) {
  const text = message.toLowerCase().trim();

  if (/^(hi|hello|hey|namaste|hii|helo)\b/.test(text)) {
    return "Hello! 👋 Welcome to Tanusri Enterprise. Main safety products search kar sakta hoon, FAQs ka jawab de sakta hoon aur WhatsApp enquiry mein help kar sakta hoon.";
  }

  if (
    text.includes("what products") ||
    text.includes("all products") ||
    text.includes("kya products") ||
    text.includes("product range")
  ) {
    const categories = [...new Set(products.map((p) => p.category))];
    return `Hum in product categories mein help kar sakte hain:\n${categories.map((c) => "• " + c).join("\n")}\n\nKisi product ya category ka naam type karke search karein.`;
  }

  const matches = products.filter((product) => {
    const haystack =
      `${product.name} ${product.category} ${product.model || ""} ${product.key || ""}`.toLowerCase();

    return text
      .split(/[\s,?.!]+/)
      .filter((word) => word.length > 2)
      .some((word) => haystack.includes(word));
  });

  if (matches.length > 0) {
    return `Aapke search se related products:\n${matches
      .slice(0, 5)
      .map((p) => `• ${p.name} (${p.category})`)
      .join("\n")}\n\nPrice aur availability ke liye WhatsApp par enquiry karein.`;
  }

  const faq = faqs.find((item) =>
    item.keywords.some((keyword) => text.includes(keyword))
  );

  if (faq) return faq.answer;

  if (
    text.includes("helmet") ||
    text.includes("shoe") ||
    text.includes("glove") ||
    text.includes("suit") ||
    text.includes("goggle") ||
    text.includes("jacket")
  ) {
    return "Main exact product match nahi dhoondh paaya. Product ka naam ya category thoda aur detail mein type karein, ya WhatsApp par enquiry karein.";
  }

  return "Main Tanusri Enterprise ke industrial safety products aur common enquiries mein help kar sakta hoon. Product ka naam, category, price, delivery ya quotation ke baare mein poochhein.";
}

export default function FreeChatbot({ products = [] }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Namaste! 👋 Tanusri Enterprise mein welcome. Aap safety products search kar sakte hain ya price, delivery aur quotation ke baare mein poochh sakte hain.",
    },
  ]);

  const whatsappUrl = useMemo(
    () =>
      `https://wa.me/${PHONE}?text=${encodeURIComponent(
        "Hello Tanusri Enterprise, I need help with industrial safety products."
      )}`,
    []
  );

  function sendMessage(value = input) {
    const message = value.trim();
    if (!message) return;

    const reply = getReply(message, products);

    setMessages((previous) => [
      ...previous,
      { from: "user", text: message },
      { from: "bot", text: reply },
    ]);
    setInput("");
  }

  return (
    <div className="fixed bottom-5 right-5 z-[1100] font-sans">
      {open && (
        <section className="mb-3 flex h-[min(520px,75dvh)] w-[min(360px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <header className="flex items-center justify-between bg-slate-900 p-4 text-white">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-orange-500 p-2">
                <Bot size={20} />
              </span>
              <div>
                <h2 className="font-bold">Tanusri Assistant</h2>
                <p className="text-xs text-slate-300">Product help & enquiries</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chatbot"
              className="rounded-lg p-2 hover:bg-slate-700"
            >
              <X size={20} />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-3">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`whitespace-pre-line rounded-xl px-3 py-2.5 text-sm ${
                  message.from === "user"
                    ? "ml-8 bg-orange-500 text-white"
                    : "mr-5 border border-slate-200 bg-white text-slate-800"
                }`}
              >
                {message.text}
              </div>
            ))}

            <div className="flex flex-wrap gap-2">
              {["Show products", "Price / quotation", "Delivery details"].map(
                (suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => sendMessage(suggestion)}
                    className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700 hover:border-orange-500"
                  >
                    {suggestion}
                  </button>
                )
              )}
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-green-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
          >
            <MessageCircle size={17} />
            Chat with us on WhatsApp
          </a>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <Search size={18} className="shrink-0 text-slate-400" />
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Search products or ask..."
              aria-label="Chat message"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="rounded-lg bg-orange-500 p-2 text-white hover:bg-orange-600"
            >
              <Send size={17} />
            </button>
          </form>
        </section>
      )}

      <button
        onClick={() => setOpen((previous) => !previous)}
        aria-label={open ? "Close chatbot" : "Open chatbot"}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg transition hover:scale-105 hover:bg-orange-600"
      >
        {open ? <X size={25} /> : <MessageCircle size={26} />}
      </button>
    </div>
  );
}
