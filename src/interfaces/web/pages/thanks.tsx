import PageContainer from "../components/PageContainer";
import PrimaryButton from "../components/PrimaryButton";

export default function ThanksPage() {
  const goHome = () => {
      window.location.assign("/");
  };

  return (
    <PageContainer>
      <div className="w-full max-w-xl rounded-3xl border border-white/70 bg-white/75 p-8 text-center shadow-2xl backdrop-blur-md sm:p-10">
        <img
          src="/images/happy-cat.jpg"
          alt=":)"
          className="mb-6 h-120 w-full rounded-2xl object-cover object-[center_25%]"
        />
        
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-pink-100 text-4xl">
          🖤
        </div>

        <h1 className="text-3xl font-bold text-slate-800 sm:text-4xl">
          IHIHIHI THANK YOU BUB
        </h1>

        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          YOUR ANSWER IS SAVED, I CAN'T WAIT TO SEE YOU. AMO-TE MAIS DO QUE AMOR.
        </p>

        <div className="mt-8">
          <PrimaryButton type="button" onClick={goHome}>
            Voltar ao início
          </PrimaryButton>
        </div>
      </div>
    </PageContainer>
  );
}