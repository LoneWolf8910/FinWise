import { useState } from "react";
import {
    ArrowLeft,
    Upload,
    Image,
    QrCode,
    MessageSquare,
    Link,
    ShieldCheck,
    FileSearch,
} from "lucide-react";

function Analyze() {
    const [inputType, setInputType] = useState("message");
    const [message, setMessage] = useState("");
    const [file, setFile] = useState(null);

    const handleFileChange = (event) => {
        const selectedFile = event.target.files[0];

        if (selectedFile) {
            setFile(selectedFile);
        }
    };

    // const handleAnalyze = () => {
    //     console.log({
    //         inputType,
    //         message,
    //         file,
    //     });

    //     alert("Analysis engine will be connected in the next step.");
    // };

    const handleAnalyze = () => {
        window.location.href = "/result";
    };

    return (
        <div className="min-h-screen bg-[#05070a] text-white">

            {/* Header */}
            <header className="border-b border-white/10">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

                    <a
                        href="/"
                        className="flex items-center gap-2 text-slate-300 transition hover:text-white"
                    >
                        <ArrowLeft size={18} />
                        Back to FinWise
                    </a>

                    <div className="flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
                            <ShieldCheck size={20} />
                        </div>

                        <span className="font-semibold">
                            FinWise
                        </span>
                    </div>

                </div>
            </header>


            {/* Main */}
            <main className="mx-auto max-w-5xl px-6 py-16">

                {/* Heading */}
                <div className="text-center">

                    <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2 text-sm text-blue-300">
                        <FileSearch size={16} />
                        Transaction Analyzer
                    </div>

                    <h1 className="mt-6 text-4xl font-bold md:text-5xl">
                        Check before you pay.
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400">
                        Submit a payment request and FinWise will analyze it for
                        suspicious patterns and financial risk.
                    </p>

                </div>


                {/* Analyzer */}
                <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-3">

                    <div className="rounded-2xl border border-white/10 bg-[#090d12] p-6 md:p-10">

                        {/* Input selector */}
                        <div className="grid gap-3 sm:grid-cols-3">

                            <InputType
                                active={inputType === "message"}
                                icon={<MessageSquare size={19} />}
                                title="Message"
                                description="SMS or text"
                                onClick={() => setInputType("message")}
                            />

                            <InputType
                                active={inputType === "screenshot"}
                                icon={<Image size={19} />}
                                title="Screenshot"
                                description="Payment image"
                                onClick={() => setInputType("screenshot")}
                            />

                            <InputType
                                active={inputType === "qr"}
                                icon={<QrCode size={19} />}
                                title="QR Code"
                                description="Payment QR"
                                onClick={() => setInputType("qr")}
                            />

                        </div>


                        {/* Message input */}
                        {inputType === "message" && (
                            <div className="mt-8">

                                <label className="mb-3 block text-sm font-medium text-slate-300">
                                    Paste the payment message or request
                                </label>

                                <textarea
                                    value={message}
                                    onChange={(event) => setMessage(event.target.value)}
                                    placeholder="Example: Your account will be suspended today. Complete verification by paying ₹1,999..."
                                    className="min-h-[220px] w-full resize-none rounded-2xl border border-white/10 bg-[#05070a] p-5 text-sm leading-6 text-white outline-none placeholder:text-slate-600 focus:border-blue-500/50"
                                />

                                <div className="mt-3 flex justify-between text-xs text-slate-600">
                                    <span>
                                        Do not enter passwords, PINs or OTPs.
                                    </span>

                                    <span>
                                        {message.length} characters
                                    </span>
                                </div>

                            </div>
                        )}


                        {/* File input */}
                        {(inputType === "screenshot" || inputType === "qr") && (
                            <div className="mt-8">

                                <label className="mb-3 block text-sm font-medium text-slate-300">
                                    Upload {inputType === "qr" ? "a QR code" : "a payment screenshot"}
                                </label>

                                <label className="flex min-h-[240px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#05070a] px-6 text-center transition hover:border-blue-500/40 hover:bg-blue-500/[0.02]">

                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleFileChange}
                                    />

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                                        {inputType === "qr" ? (
                                            <QrCode size={26} />
                                        ) : (
                                            <Upload size={26} />
                                        )}
                                    </div>

                                    <p className="mt-5 font-medium">
                                        {file ? file.name : "Click to upload an image"}
                                    </p>

                                    <p className="mt-2 text-sm text-slate-500">
                                        PNG, JPG or WEBP
                                    </p>

                                </label>

                            </div>
                        )}


                        {/* Analyze button */}
                        <button
                            onClick={handleAnalyze}
                            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-medium transition hover:bg-blue-500"
                        >
                            Analyze transaction
                            <ShieldCheck size={19} />
                        </button>


                        {/* Privacy note */}
                        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-600">
                            <ShieldCheck size={14} />
                            FinWise never requires your banking password, PIN or OTP.
                        </div>

                    </div>

                </div>

            </main>

        </div>
    );
}


function InputType({
    active,
    icon,
    title,
    description,
    onClick,
}) {
    return (
        <button
            onClick={onClick}
            className={`rounded-2xl border p-4 text-left transition ${active
                ? "border-blue-500/50 bg-blue-500/10"
                : "border-white/10 bg-[#05070a] hover:border-white/20"
                }`}
        >

            <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${active
                    ? "bg-blue-500/15 text-blue-400"
                    : "bg-white/5 text-slate-500"
                    }`}
            >
                {icon}
            </div>

            <p className="mt-4 font-medium">
                {title}
            </p>

            <p className="mt-1 text-xs text-slate-500">
                {description}
            </p>

        </button>
    );
}


export default Analyze;