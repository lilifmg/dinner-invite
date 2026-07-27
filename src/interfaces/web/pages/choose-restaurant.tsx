import { useEffect, useMemo, useState } from "react";

import PageContainer from "../components/PageContainer";
import RestaurantSelector from "../components/RestaurantSelector";
import CustomSuggestionField from "../components/CustomSuggestionField";
import NoteField from "../components/NoteField";
import SubmitButton from "../components/SubmitButton";

type Invitation = {
    id: string;
    slug: string;
    title: string;
    question: string;
    photoUrl: string;
};

type Restaurant = {
    id: string;
    invitationId: string;
    name: string;
    emoji: string;
    displayOrder: number;
};

const fallbackInvitation: Invitation = {
    id: "invite-1",
    slug: "2-years",
    title: "2 years 🖤",
    question:
        "Hi my love, I was wondering could I perhaps take you out for dinner on August 17th 20:00?",
    photoUrl: "/images/main-pic.jpg",
};

export default function ChooseRestaurantPage() {

    const [invitation, setInvitation] =
        useState<Invitation>(fallbackInvitation);

    const [restaurants, setRestaurants] =
        useState<Restaurant[]>([]);

    const [loadingRestaurants, setLoadingRestaurants] =
        useState(true);

    const [selectedRestaurantIds, setSelectedRestaurantIds] =
        useState<string[]>([]);

    const [customSuggestion, setCustomSuggestion] =
        useState("");

    const [note, setNote] =
        useState("");

    const [isSubmitting, setIsSubmitting] =
        useState(false);

    const [errorMessage, setErrorMessage] =
        useState("");

    useEffect(() => {

        const stored =
            sessionStorage.getItem("dinner-invite");

        if (!stored) {
            return;
        }

        try {

            const parsed =
                JSON.parse(stored) as Invitation;

            setInvitation(parsed);

        } catch {

            setInvitation(fallbackInvitation);

        }

    }, []);

    useEffect(() => {

        const loadRestaurants = async () => {

            try {

                const response =
                    await fetch("/api/get-restaurants");

                if (!response.ok) {
                    throw new Error();
                }

                const data =
                    (await response.json()) as Restaurant[];

                setRestaurants(data);

            } catch {

                setRestaurants([]);

                setErrorMessage(
                    "Não foi possível carregar os restaurantes.",
                );

            } finally {

                setLoadingRestaurants(false);

            }

        };

        loadRestaurants();

    }, []);

    const canSubmit = useMemo(() => {

        return selectedRestaurantIds.length > 0;

    }, [selectedRestaurantIds]);

    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>,
    ) => {

        event.preventDefault();

        setErrorMessage("");

        if (!canSubmit) {

            setErrorMessage(
                "Escolhe um restaurante por favor :(",
            );

            return;

        }

        setIsSubmitting(true);

        try {

            const response =
                await fetch("/api/submit-response", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        invitationId: invitation.id,
                        accepted: true,
                        restaurantIds: selectedRestaurantIds,
                        customSuggestion:
                            customSuggestion.trim() || null,
                        note:
                            note.trim() || null,
                    }),
                });

            if (!response.ok) {
                throw new Error();
            }

            window.location.href = "/thanks";

        } catch {

            setErrorMessage(
                "Não consegui guardar a resposta. Tenta outra vez.",
            );

        } finally {

            setIsSubmitting(false);

        }

    };

    if (loadingRestaurants) {

        return (
            <PageContainer>
                <p className="text-center text-lg">
                    A carregar restaurantes...
                </p>
            </PageContainer>
        );

    }

    return (
        <PageContainer>
            <div className="w-full max-w-2xl rounded-3xl border border-white/70 bg-white/80 p-6 shadow-2xl backdrop-blur-md">

                <img
                    src="/images/thinking-cat.jpg"
                    alt="Thinking..."
                    className="mb-6 h-90 w-full rounded-2xl object-cover object-[center_25%]"
                />

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                >

                    <div className="space-y-2 text-center">

                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-pink-500">
                            Anniversary dinner ihihi
                        </p>

                        <h1 className="text-2xl font-bold text-slate-800">
                            Choose your restaurant(s)
                        </h1>

                        <p className="text-sm text-slate-600">
                            Podes escolher mais do que um.
                        </p>

                    </div>

                    <RestaurantSelector
                        restaurants={restaurants}
                        selectedIds={selectedRestaurantIds}
                        onChange={setSelectedRestaurantIds}
                    />

                    <CustomSuggestionField
                        value={customSuggestion}
                        onChange={setCustomSuggestion}
                    />

                    <NoteField
                        value={note}
                        onChange={setNote}
                    />

                    {errorMessage && (
                        <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                            {errorMessage}
                        </p>
                    )}

                    <div className="flex items-center justify-between">

                        <p className="text-sm text-slate-500">
                            {selectedRestaurantIds.length} restaurant(s) selected
                        </p>

                        <SubmitButton
                            type="submit"
                            disabled={!canSubmit || isSubmitting}
                            isLoading={isSubmitting}
                        >
                            Confirmar
                        </SubmitButton>

                    </div>

                </form>

            </div>
        </PageContainer>
    );

}