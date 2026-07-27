import { useEffect, useState } from "react";

import HeroCard from "../components/HeroCard";
import MainQuestion from "../components/MainQuestion";
import AnimatedNoButton from "../components/AnimatedNoButton";
import PageContainer from "../components/PageContainer";
import PrimaryButton from "../components/PrimaryButton";

type Invitation = {
    id: string;
    slug: string;
    title: string;
    question: string;
    photoUrl: string;
};

const fallbackInvitation: Invitation = {
    id: "invite-1",
    slug: "2-years",
    title: "2 years 🖤",
    question:
        "Hi my love, I was wondering could I perhaps take you out for dinner on August 17th at 20:00?",
    photoUrl: "/images/main-pic.jpg",
};

export default function IndexPage() {
    const [invitation, setInvitation] =
        useState<Invitation>(fallbackInvitation);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const loadInvitation = async () => {

            try {

                const response =
                    await fetch("/api/get-invitation?slug=2-years");

                if (!response.ok) {
                    throw new Error();
                }

                const invitation =
                    (await response.json()) as Invitation;

                setInvitation(invitation);

                sessionStorage.setItem(
                    "dinner-invite",
                    JSON.stringify(invitation),
                );

            } catch {

                setInvitation(fallbackInvitation);

                sessionStorage.setItem(
                    "dinner-invite",
                    JSON.stringify(fallbackInvitation),
                );

            } finally {

                setLoading(false);

            }

        };

        loadInvitation();

    }, []);

    const goToRestaurantPage = () => {

        sessionStorage.setItem(
            "dinner-invite",
            JSON.stringify(invitation),
        );

        window.location.href = "/choose-restaurant";

    };

    if (loading) {
        return (
            <PageContainer>
                <p className="text-center text-lg">
                    Loading...
                </p>
            </PageContainer>
        );
    }

    return (
        <PageContainer>

            <div className="w-full">

                <HeroCard
                    imageUrl={invitation.photoUrl}
                    alt={invitation.title}
                    title="2 years 🖤"
                    imageClassName="object-[center_65%]"
                >

                    <MainQuestion
                        question={invitation.question}
                    />

                    <div className="mt-8 flex justify-center gap-6">

                        <PrimaryButton
                            type="button"
                            onClick={goToRestaurantPage}
                        >
                            YES OF COURSE 🖤
                        </PrimaryButton>

                        <AnimatedNoButton />

                    </div>

                    <p className="mt-6 text-center text-sm text-slate-500">
                        There is only one right answer.
                    </p>

                </HeroCard>

            </div>

        </PageContainer>
    );
}