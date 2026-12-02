import { type Tilbehør } from '../interfaces/Innsenderbehovsmelding'
import { BodyShort, Detail, Heading, Box, FormSummary, Bleed, HStack } from '@navikt/ds-react'
import { useTranslation } from 'react-i18next'
import OpplysningVisning from '../soknad/OpplysningVisning'
import sharedStyles from './FormHeaderShared.module.css'
import { Avstand } from './Avstand'

type Props = {
  tilbehør: Tilbehør
}

const TilbehørVisning = ({ tilbehør }: Props) => {
  const { t } = useTranslation()

  return (
    <FormSummary.Answer>
      <FormSummary.Value>
        <FormSummary.Answers>
          <FormSummary.Answer className={sharedStyles.formheaderAnswer}>
            <FormSummary.Label className="screenreaderOnly">{t('leggTilEllerEndre.tilbehor')}</FormSummary.Label>
            <FormSummary.Value className={sharedStyles.formheaderValue}>
              <Bleed marginInline="space-4" marginBlock="space-4 space-0">
                <Box background="info-soft" borderRadius="12 12 0 0" marginBlock="space-0 space-4">
                  <div style={{ padding: '1rem' }}>
                    <Detail uppercase>{t('leggTilEllerEndre.tilbehor')}</Detail>
                    <HStack>
                      {/* For store skjermflater */}
                      <BodyShort weight="semibold" className="hjelpemiddelinfo-hmsNr desktop-only">
                        <span className="screenreaderOnly">{t('felles.hmsNummer')} </span>
                        {tilbehør.hmsArtNr}
                      </BodyShort>

                      <Heading level="4" size="small" className="hjelpemiddelinfo-navn">
                        {tilbehør.navn}
                      </Heading>

                      {/* For små skjermflater */}
                      <BodyShort weight="semibold" className="hjelpemiddelinfo-hmsNr mobile-only">
                        <span className="screenreaderOnly">{t('felles.hmsNummer')} </span>
                        {tilbehør.hmsArtNr}
                      </BodyShort>

                      <Avstand marginTop={8} />
                      <BodyShort className="hjelpemiddelinfo-antall" data-cy="hjelpemiddel-antall">
                        {t('felles.antallHjelpemidler', { antall: tilbehør.antall })}
                      </BodyShort>
                    </HStack>
                  </div>
                </Box>
              </Bleed>
            </FormSummary.Value>
          </FormSummary.Answer>
          <Avstand marginTop={2}>
            {tilbehør.opplysninger.map((opplysning, index) => {
              return <OpplysningVisning opplysning={opplysning} key={index} />
            })}
          </Avstand>
        </FormSummary.Answers>
      </FormSummary.Value>
    </FormSummary.Answer>
  );
}

export default TilbehørVisning
