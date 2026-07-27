import PageContainer from "../components/PageContainer";
import PrimaryButton from "../components/PrimaryButton";

export default function NotAllowedPage() {
    const goBack = () => {
        window.location.assign("/");
    };

    return (
        <PageContainer>
            <div className="w-full max-w-xl rounded-3xl border border-white/70 bg-white/80 p-6 text-center shadow-2xl backdrop-blur-md sm:p-8">
                <img
                    src="/images/sad-cat.jpg"
                    alt=":("
                    className="mb-6 h-80 w-full rounded-2xl object-cover object-[center_5%]"
                />

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-pink-500">
                    Wha?...
                </p>

                <h1 className="mt-2 text-3xl font-bold text-slate-800">
                    What? Why Not? 🥺 Please say yes
                </h1>

                <p className="mt-4 text-lg leading-relaxed text-slate-600">
                    I can't believe you said no 😭 Please reconsider meu amor
                </p>

                <div className="mt-8">
                    <PrimaryButton
                        type="button"
                        onClick={goBack}
                    >
                        Go Back
                    </PrimaryButton>
                </div>
            </div>
        </PageContainer>
    );
}