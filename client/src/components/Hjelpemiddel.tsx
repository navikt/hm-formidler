import { BodyShort, Heading, Box, FormSummary, Bleed, HStack, BodyLong } from '@navikt/ds-react'
import React from 'react'
import { useTranslation } from 'react-i18next'
import type { Hjelpemiddel } from '../interfaces/Innsenderbehovsmelding'
import OpplysningVisning from '../soknad/OpplysningVisning'
import VarselVisning from '../soknad/VarselVisning'
import { Avstand } from './Avstand'
import Rangering from './Rangering'
import sharedStyles from './FormHeaderShared.module.css'
import Tilbehoerinfo from './Tilbehoerinfo'

type HjelpemiddelProps = {
  hm: Hjelpemiddel
}

const Hjelpemiddelinfo: React.FC<HjelpemiddelProps> = (props: HjelpemiddelProps) => {
  const { hm } = props

  const { t } = useTranslation()

  return (
    <FormSummary.Answer>
      <FormSummary.Value>
        <FormSummary.Answers>
          <FormSummary.Answer className={sharedStyles.formheaderAnswer}>
            <FormSummary.Label className="screenreaderOnly">{t('oppsummering.hjelpemiddel')}</FormSummary.Label>
            <FormSummary.Value className={sharedStyles.formheaderValue}>
              <Bleed marginInline="space-4" marginBlock="space-4 space-0">
                <Box background="info-soft" borderRadius="12 12 0 0" marginBlock="space-0 space-4">
                  <div style={{ padding: '1rem' }}>
                    <HStack>
                      {/* For store skjermflater */}
                      <BodyShort weight="semibold" className="hjelpemiddelinfo-hmsNr desktop-only">
                        <span className="screenreaderOnly">{t('felles.hmsNummer')} </span>
                        {hm.produkt.hmsArtNr}
                      </BodyShort>

                      <Heading level="3" size="small" className="hjelpemiddelinfo-navn">
                        {hm.produkt.artikkelnavn}
                      </Heading>

                      {/* For små skjermflater */}
                      <BodyShort weight="semibold" className="hjelpemiddelinfo-hmsNr mobile-only">
                        <span className="screenreaderOnly">{t('felles.hmsNummer')} </span>
                        {hm.produkt.hmsArtNr}
                      </BodyShort>

                      <Avstand marginTop={8} />
                      <BodyShort className="hjelpemiddelinfo-antall">
                        {t('felles.antallHjelpemidler', { antall: hm.antall })}
                      </BodyShort>
                    </HStack>
                    <HStack>
                      <BodyLong>{hm.produkt.iso8Tittel}</BodyLong>
                    </HStack>
                    {hm.produkt.rangering && (
                      <Avstand marginTop={2}>
                        <Rangering rangering={hm.produkt.rangering.toString()} />
                      </Avstand>
                    )}
                  </div>
                </Box>
              </Bleed>
            </FormSummary.Value>
          </FormSummary.Answer>

          {hm.opplysninger.map((opplysning, index) => {
            return <OpplysningVisning opplysning={opplysning} key={index} />
          })}

          {hm.varsler.map((varsel, index) => {
            return <VarselVisning varsel={varsel} key={index} />
          })}

          {hm.bytter.map((bytte, index) => {
            return (
              <React.Fragment key={index}>
                <FormSummary.Answer>
                  {bytte.erTilsvarende && (
                    <FormSummary.Label>{t('hjelpemiddelinfo.bytte.skalByttesInn')}</FormSummary.Label>
                  )}
                  {!bytte.erTilsvarende && (
                    <FormSummary.Label>{t('hjelpemiddelinfo.bytte.skalLeveresTilbake')}</FormSummary.Label>
                  )}
                  <FormSummary.Value>
                    {bytte.hmsnr} {bytte.hjmNavn}
                    {bytte.serienr && (
                      <>
                        <br />
                        {t('felles.serienummer')}: {bytte.serienr}
                      </>
                    )}
                  </FormSummary.Value>
                </FormSummary.Answer>

                {bytte.årsak && (
                  <FormSummary.Answer>
                    <FormSummary.Label>{t('hjelpemiddelinfo.bytte.begrunnelseForBytte')}</FormSummary.Label>
                    <FormSummary.Value>
                      {t('hjelpemiddelinfo.bytte.hjelpemiddeletSkalByttesFordi')}{' '}
                      {t(`hjelpemiddelinfo.bytte.årsak.${bytte.årsak}`)}.
                    </FormSummary.Value>
                  </FormSummary.Answer>
                )}
              </React.Fragment>
            )
          })}

          {hm.tilbehør && hm.tilbehør.length > 0 && <Tilbehoerinfo tilbehoerListe={hm.tilbehør} />}
        </FormSummary.Answers>
      </FormSummary.Value>
    </FormSummary.Answer>
  );
}

export default Hjelpemiddelinfo
