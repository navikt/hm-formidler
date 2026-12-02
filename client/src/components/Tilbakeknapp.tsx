import { ChevronLeftIcon } from '@navikt/aksel-icons'
import { Button, type ButtonProps } from '@navikt/ds-react'

const Tilbakeknapp = ({ children, ...rest }: ButtonProps) => {
  return (
    <Button
      variant="tertiary"
      {...rest}
      icon={<ChevronLeftIcon aria-hidden="true" />}
      iconPosition="left"
    >
      {children}
    </Button>
  )
}

export default Tilbakeknapp
