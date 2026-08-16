import {
    ShieldAlert,
    ArrowLeft,
    AlertTriangle,
    UserRoundX,
    Link2Off,
    ShieldCheck,
    ArrowRight,
} from "lucide-react";

function Result() {
    return (
        <div className="min-h-screen bg-[#05070a] text-white">

            {/* Header */}
            <header className="border-b border-white/10">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

                    <a
                        href="/analyze"
                        className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
                    >
                        <ArrowLeft size={17} />
                        Analyze another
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
            <main className="mx-auto max-w-5xl px-6 py-14">

                {/* Heading */}
                <div className="text-center">

                    <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-red-500/20 bg-red-500/5 px-4 py-2 text-sm text-red-400">
                        <ShieldAlert size={16} />
                        High Risk Detected
                    </div>

                    <h1 className="mt-6 text-4xl font-bold md:text-5xl">
                        Think twice before paying.
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl text-slate-400">
                        FinWise detected multiple signals associated with potentially
                        fraudulent financial activity.
                    </p>

                </div>


                {/* Risk score */}
                <section className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-3">

                    <div className="rounded-2xl border border-red-500/10 bg-[#090d12] p-8 md:p-12">

                        <div className="grid gap-10 md:grid-cols-2">

                            {/* Score */}
                            <div>

                                <p className="text-sm font-medium text-slate-500">
                                    FINANCIAL RISK SCORE
                                </p>

                                <div className="mt-4 flex items-end gap-3">

                                    <span className="text-7xl font-bold tracking-tight">
                                        91
                                    </span>

                                    <span className="mb-3 text-xl text-slate-600">
                                        / 100
                                    </span>

                                </div>

                                <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">

                                    <div className="h-full w-[91%] rounded-full bg-red-500" />

                                </div>

                                <p className="mt-4 text-sm text-red-400">
                                    Critical risk level
                                </p>

                            </div>


                            {/* Recommendation */}
                            <div className="rounded-2xl border border-red-500/15 bg-red-500/[0.03] p-6">

                                <div className="flex items-center gap-3">

                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                                        <ShieldAlert size={20} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold">
                                            Recommended action
                                        </p>

                                        <p className="mt-1 text-xs text-slate-500">
                                            Do not proceed yet
                                        </p>
                                    </div>

                                </div>

                                <p className="mt-5 text-sm leading-6 text-slate-400">
                                    Independently verify the recipient and payment request
                                    before transferring any money.
                                </p>

                            </div>

                        </div>

                    </div>

                </section>


                {/* Risk signals */}
                <section className="mt-8">

                    <div className="mb-5">

                        <p className="text-sm font-medium text-blue-400">
                            RISK BREAKDOWN
                        </p>

                        <h2 className="mt-2 text-2xl font-bold">
                            Why is this risky?
                        </h2>

                    </div>


                    <div className="grid gap-4 md:grid-cols-3">

                        <RiskSignal
                            icon={<AlertTriangle size={20} />}
                            title="Artificial urgency"
                            severity="HIGH"
                            description="The request pressures the user to make an immediate payment."
                        />

                        <RiskSignal
                            icon={<UserRoundX size={20} />}
                            title="Possible impersonation"
                            severity="HIGH"
                            description="The sender may be attempting to impersonate a trusted organization."
                        />

                        <RiskSignal
                            icon={<Link2Off size={20} />}
                            title="Suspicious payment request"
                            severity="MEDIUM"
                            description="The requested payment destination requires additional verification."
                        />

                    </div>

                </section>


                {/* Explanation */}
                <section className="mt-8 rounded-2xl border border-white/10 bg-[#090d12] p-7">

                    <p className="text-sm font-medium text-blue-400">
                        FINWISE EXPLANATION
                    </p>

                    <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400">
                        This transaction contains multiple characteristics commonly
                        associated with financial scams. The combination of urgency,
                        potential impersonation, and an unusual payment request
                        significantly increases the overall risk.
                    </p>

                </section>


                {/* Actions */}
                <section className="mt-8 grid gap-4 md:grid-cols-2">

                    <button className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-medium transition hover:bg-blue-500">
                        Simulate transaction
                        <ArrowRight size={18} />
                    </button>

                    <a
                        href="/analyze"
                        className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-6 py-4 font-medium text-slate-300 transition hover:bg-white/5"
                    >
                        Analyze another transaction
                    </a>

                </section>

            </main>

        </div>
    );
}


function RiskSignal({
    icon,
    title,
    severity,
    description,
}) {
    return (
        <div className="rounded-2xl border border-white/10 bg-[#090d12] p-6">

            <div className="flex items-center justify-between">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                    {icon}
                </div>

                <span className="text-xs font-medium text-red-400">
                    {severity}
                </span>

            </div>

            <h3 className="mt-5 font-semibold">
                {title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
                {description}
            </p>

        </div>
    );
}


export default Result;