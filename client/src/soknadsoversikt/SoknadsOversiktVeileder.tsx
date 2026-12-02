import { BodyShort, GuidePanel, Heading, List, ReadMore } from '@navikt/ds-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import SpotIllustration from '../assets/svg/illu_veileder_HMS.svg?react'
import StatusBeskrivelse from '../components/StatusBeskrivelse'
import { useRoller } from '../statemanagement/ApplicationContext'
import './../stylesheet/styles.scss'

const SoknadsOversiktVeileder: React.FC = () => {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  const { kanSøke, kanBrukeDigitalBekreftelse } = useRoller()

  return (
    <div className="veilederWrapperPanel">
      <GuidePanel poster illustration={<SpotIllustration aria-hidden="true" />}>
        <BodyShort>
          {t('hoved.veilederpanel.p0')}
          {kanBrukeDigitalBekreftelse && t('hoved.veilederpanel.p1')}
          {t('hoved.veilederpanel.p2')}
        </BodyShort>
        {kanBrukeDigitalBekreftelse && (
          <BodyShort style={{ marginTop: '0.5rem' }}>{t('hoved.veilederpanel.p3')}</BodyShort>
        )}

        <ReadMore
          style={{ marginTop: '2rem' }}
          header={isOpen ? t('hoved.veilederpanel.statuser.lukk') : t('hoved.veilederpanel.statuser.apne')}
          onClick={() => setIsOpen(!isOpen)}
        >
          <Heading size="medium" level="2">
            {t('soknadsoversikt.soknadsoversikt.beskrivelseAvStatuser')}
          </Heading>

          <List as="ul" style={{ listStyleType: 'none', padding: '0' }}>
            {kanBrukeDigitalBekreftelse && (
              <>
                <List.Item>
                  <StatusBeskrivelse
                    tittel={t('statuser.venter.tittel')}
                    beskrivelse={t('statuser.venter.beskrivelse')}
                  />
                </List.Item>
                <List.Item>
                  <StatusBeskrivelse
                    tittel={t('statuser.innsendtAvBruker.tittel')}
                    beskrivelse={t('statuser.innsendtAvBruker.beskrivelse')}
                  />
                </List.Item>
              </>
            )}
            {kanSøke && (
              <List.Item>
                <StatusBeskrivelse
                  tittel={t('statuser.innsendtAvDeg.tittel')}
                  beskrivelse={t('statuser.innsendtAvDeg.beskrivelse')}
                />
              </List.Item>
            )}
            <List.Item>
              <StatusBeskrivelse
                tittel={t('statuser.underBehandling.tittel')}
                beskrivelse={t('statuser.underBehandling.beskrivelse')}
              />
            </List.Item>
            {kanSøke && (
              <>
                <List.Item>
                  <StatusBeskrivelse
                    tittel={t('statuser.innvilget.tittel')}
                    beskrivelse={t('statuser.innvilget.beskrivelse')}
                  />
                </List.Item>
                <List.Item>
                  <StatusBeskrivelse
                    tittel={t('statuser.delvisInnvilget.tittel')}
                    beskrivelse={t('statuser.delvisInnvilget.beskrivelse')}
                  />
                </List.Item>
              </>
            )}
            <List.Item>
              <StatusBeskrivelse
                tittel={t('statuser.godkjent.tittel')}
                beskrivelse={t('statuser.godkjent.beskrivelse')}
              />
            </List.Item>
            {kanBrukeDigitalBekreftelse && (
              <>
                <List.Item>
                  <StatusBeskrivelse
                    tittel={t('statuser.slettet.tittel')}
                    beskrivelse={t('statuser.slettet.beskrivelse')}
                  />
                </List.Item>

                <List.Item>
                  <StatusBeskrivelse
                    tittel={t('statuser.slettetFrist.tittel')}
                    beskrivelse={t('statuser.slettetFrist.beskrivelse')}
                  />
                </List.Item>
              </>
            )}
            <List.Item>
              <StatusBeskrivelse
                tittel={t('statuser.avslatt.tittel')}
                beskrivelse={t('statuser.avslatt.beskrivelse')}
              />
            </List.Item>

            <List.Item>
              <StatusBeskrivelse tittel={t('statuser.avvist.tittel')} beskrivelse={t('statuser.avvist.beskrivelse')} />
            </List.Item>
            {kanSøke && (
              <List.Item>
                <StatusBeskrivelse
                  tittel={t('statuser.henlagt.tittel')}
                  beskrivelse={t('statuser.henlagt.beskrivelse')}
                />
              </List.Item>
            )}
            <List.Item>
              <StatusBeskrivelse tittel={t('statuser.lukket.tittel')} beskrivelse={t('statuser.lukket.beskrivelse')} />
            </List.Item>
            {kanSøke && (
              <List.Item>
                <StatusBeskrivelse
                  tittel={t('statuser.ferdig.tittel')}
                  beskrivelse={t('statuser.ferdig.beskrivelse')}
                />
              </List.Item>
            )}
          </List>
        </ReadMore>
      </GuidePanel>
    </div>
  )
}

export default SoknadsOversiktVeileder
