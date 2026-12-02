import { useTranslation } from 'react-i18next'
import { type Brukersituasjon, type Funksjonsbeskrivelse } from '../interfaces/Innsenderbehovsmelding'
import { FormSummary, List } from '@navikt/ds-react'
import { lokaliser } from './OpplysningVisning'

interface Props {
  funksjonsbeskrivelse?: Funksjonsbeskrivelse
  brukersituasjon: Brukersituasjon
}

const FunksjonsbeskrivelseOppsummering = ({ funksjonsbeskrivelse, brukersituasjon }: Props) => {
  const { t } = useTranslation()

  const { innbyggersVarigeFunksjonsnedsettelse, diagnose, beskrivelse } = funksjonsbeskrivelse ?? {}

  return (
    <FormSummary>
      <FormSummary.Header>
        <FormSummary.Heading level="2">{t('funksjonsbeskrivelse.personensSituasjon')}</FormSummary.Heading>
      </FormSummary.Header>
      <FormSummary.Answers>
        {funksjonsbeskrivelse && (
          <>
            <FormSummary.Answer>
              <FormSummary.Label>{t('funksjonsbeskrivelse.sykdomSkadeLyte')}</FormSummary.Label>
              <FormSummary.Value>
                {t(`funksjonsbeskrivelse.innbyggersVarigeFunksjonsnedsettelse.${innbyggersVarigeFunksjonsnedsettelse}`)}
              </FormSummary.Value>
            </FormSummary.Answer>
            {diagnose && (
              <FormSummary.Answer>
                <FormSummary.Label>{t('funksjonsbeskrivelse.diagnose')}</FormSummary.Label>
                <FormSummary.Value>{diagnose}</FormSummary.Value>
              </FormSummary.Answer>
            )}
            <FormSummary.Answer>
              <FormSummary.Label>{t('funksjonsbeskrivelse.funksjonsbeskrivelse')}</FormSummary.Label>
              <FormSummary.Value>{beskrivelse}</FormSummary.Value>
            </FormSummary.Answer>
          </>
        )}
        <FormSummary.Answer>
          <FormSummary.Label>{t('oppsummering.innsenderVurdert')}</FormSummary.Label>
          <FormSummary.Value>
            <List as="ul">
              {brukersituasjon.vilkår.map((vilkår, i) => {
                return <List.Item key={i}>{lokaliser(vilkår.tekst)}</List.Item>
              })}
            </List>
          </FormSummary.Value>
        </FormSummary.Answer>
      </FormSummary.Answers>
    </FormSummary>
  )
}

export default FunksjonsbeskrivelseOppsummering
