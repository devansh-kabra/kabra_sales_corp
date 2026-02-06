import Alert from "./Alert";
import { useState } from "react";

export default function PopupForm({ setPopup }) {

    const [alert, setAlert] = useState({ show: false, message: "" });

    function submitForm() {
        const name = document.getElementById("name").value;
        const address = document.getElementById("address").value;
        const contact = document.getElementById("contact").value;
        const type = document.getElementById("type").value;

        if (name.length === 0) {
            setAlert({ show: true, message: "Name is required" });
            setTimeout(() => setAlert({ show: false, message: "" }), 1500);
        } else {
            const nameMsg = `Hi I am ${name}\n`;
            const typeMsg = type.length > 0 ? `I am interested in ${type} uniforms\n` : "I am interested in uniforms\n";
            const contactMsg = contact.length > 0 ? `My contact details are ${contact}\n` : "";
            const addressMsg = address.length > 0 ? `My address is ${address}` : "";

            const whatsappMessage = `${nameMsg} ${typeMsg} ${contactMsg} ${addressMsg}`;
            window.open(`https://wa.me/${process.env.NEXT_PUBLIC_PHONE_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
            setPopup(false);
        }
    }

    return (
        <div className="fixed inset-0 z-100 bg-[#0d1b2a]/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-500">
            <div className="bg-white w-full max-w-lg rounded-sm overflow-hidden shadow-2xl relative border-t-4 border-[#d4af37]">

                {/* Close Button */}
                <button
                    onClick={() => setPopup(false)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-[#0d1b2a] transition-colors"
                >
                    <span className="text-2xl">✕</span>
                </button>

                <div className="p-8 md:p-10">
                    {/* Header Text */}
                    <div className="text-center mb-8">
                        <h3 className="font-serif text-3xl text-[#0d1b2a] mb-2">Request a Consultation</h3>
                        <p className="text-slate-500 text-sm">
                            Are you looking for high-quality uniforms for your organization? Leave your details below, and we will reach out to you.
                        </p>
                    </div>

                    {/* Form Fields */}
                    <div className="space-y-5">
                        {[
                            { id: "name", label: "Name / Business Name", placeholder: "e.g. St. Xavier's School" },
                            { id: "address", label: "Address", placeholder: "Full address or City" },
                            { id: "contact", label: "Contact Number / Email", placeholder: "+91 00000 00000" },
                            { id: "type", label: "Type of Uniform", placeholder: "School, Hospital, Corporate or Others" },
                        ].map((field) => (
                            <div key={field.id}>
                                <label className="block text-[10px] uppercase tracking-widest text-slate-400 mb-1 font-bold">{field.label}</label>
                                <input
                                    id={field.id}
                                    type="text"
                                    className="w-full border-b border-slate-200 py-2 focus:border-[#d4af37] outline-none transition-colors text-slate-800 placeholder:text-slate-300"
                                    placeholder={field.placeholder}
                                />
                            </div>
                        ))}

                        <div className="pt-4">
                            <button onClick={submitForm}
                                className="w-full bg-[#0d1b2a] text-[#d4af37] py-4 rounded-sm font-bold uppercase text-xs tracking-[0.2em] hover:bg-slate-800 transition-all shadow-lg active:scale-[0.98]"
                            >
                                Submit
                            </button>
                            <p className="text-[10px] text-center text-slate-400 mt-4 italic">
                                *Our team typically responds within 24 business hours.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {alert.show && <Alert message={alert.message} />}
        </div>
    )
}