"use client";

import { useActionState } from "react";
import { Field, FormMessage, Input, Select } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Trip } from "@/lib/types";
import { createTrip, deleteTrip, updateTrip } from "@/server/actions/trips";

const cents = (n?: number) => (n ? (n / 100).toFixed(2).replace(".", ",") : "");

export function TripForm({ trip }: { trip?: Trip }) {
  const [state, action, pending] = useActionState(trip ? updateTrip : createTrip, undefined);
  return (
    <form action={action} className="flex flex-col gap-3.5">
      {trip && <input type="hidden" name="trip_id" value={trip.id} />}
      <Card className="flex flex-col gap-3 p-4">
        <Field label="Nome da viagem">
          <Input name="title" required maxLength={120} defaultValue={trip?.title} placeholder="Ex.: Férias em Lisboa" />
        </Field>
        <div className="flex gap-2">
          <Field label="Destino">
            <Input name="destination" required maxLength={120} defaultValue={trip?.destination} placeholder="Cidade ou região" />
          </Field>
          {trip ? (
            <Field label="UF/país (opcional)">
              <Input name="destination_region" maxLength={40} defaultValue={trip.destination_region ?? ""} />
            </Field>
          ) : (
            <Field label="Saindo de">
              <Input name="origin" maxLength={120} placeholder="Ex.: Marabá" />
            </Field>
          )}
        </div>
        {!trip && (
          <>
            <Field label="Tipo">
              <Select name="kind" defaultValue="flight">
                <option value="flight">De avião, várias cidades</option>
                <option value="road_trip">Road trip (motorhome/carro)</option>
                <option value="day_trip">Bate-volta</option>
              </Select>
            </Field>
            <div className="flex gap-2">
              <Field label="Ida">
                <Input name="start_date" type="date" required />
              </Field>
              <Field label="Volta">
                <Input name="end_date" type="date" />
              </Field>
            </div>
          </>
        )}
        <Field label="Evento ou motivo (opcional)">
          <Input name="event" maxLength={120} defaultValue={trip?.event ?? ""} placeholder="Ex.: Show do Vocal Livre" />
        </Field>
        <Field label="Resumo curto (opcional)">
          <Input name="summary" maxLength={160} defaultValue={trip?.summary ?? ""} placeholder="Ex.: Bate-volta com os pais" />
        </Field>
        {trip && (
          <>
            <div className="flex gap-2">
              <Field label="Nome no cartão">
                <Input name="card_title" maxLength={60} defaultValue={trip.card_title ?? ""} />
              </Field>
              <Field label="Subtítulo do cartão">
                <Input name="subtitle" maxLength={120} defaultValue={trip.subtitle ?? ""} />
              </Field>
            </div>
            <div className="flex gap-2">
              <Field label="Detalhe no cabeçalho">
                <Input name="header_note" maxLength={160} defaultValue={trip.header_note ?? ""} />
              </Field>
              <Field label="Rótulo de data">
                <Input name="date_label" maxLength={40} defaultValue={trip.date_label ?? ""} placeholder="Ex.: set 2027" />
              </Field>
            </div>
            <Field label="Quem vai (rótulo do grupo)">
              <Input name="group_label" maxLength={60} defaultValue={trip.group_label ?? ""} placeholder="Ex.: a família toda" />
            </Field>
            {process.env.NEXT_PUBLIC_FEATURE_ICLOUD_ALBUM === "true" && (
              <Field label="Álbum compartilhado do iCloud (experimental)" hint="Link público do álbum (https://www.icloud.com/sharedalbum/#…).">
                <Input name="album_url" type="url" maxLength={255} defaultValue={trip.album_url ?? ""} />
              </Field>
            )}
          </>
        )}
        <div className="flex gap-2">
          <Field label="Custo estimado">
            <Input name="estimated_cost" inputMode="decimal" defaultValue={cents(trip?.estimated_cost)} placeholder="0,00" />
          </Field>
          <Field label="Moeda">
            <Select name="currency" defaultValue={trip?.currency ?? "BRL"}>
              <option value="BRL">Real</option>
              <option value="USD">Dólar</option>
              <option value="EUR">Euro</option>
            </Select>
          </Field>
        </div>
        {!trip && (
          <div className="flex gap-2">
            <Field label="Já guardado (R$)">
              <Input name="saved" inputMode="decimal" placeholder="0,00" />
            </Field>
            <Field label="Guardar por mês (R$)">
              <Input name="monthly_saving" inputMode="decimal" placeholder="0,00" />
            </Field>
          </div>
        )}
      </Card>
      <FormMessage state={state} />
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Salvando…" : trip ? "Salvar" : "Criar viagem"}
      </Button>
      {trip && (
        <Button
          variant="outline"
          size="lg"
          className="text-warn-text"
          onClick={async () => {
            if (confirm(`Excluir "${trip.title}" com reservas, grupo e fotos? Não dá para desfazer.`)) await deleteTrip(trip.id);
          }}
        >
          Excluir viagem
        </Button>
      )}
    </form>
  );
}
