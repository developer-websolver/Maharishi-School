import { BadgeCheck, CalendarDays, GraduationCap } from 'lucide-react'
import { SCHOOL } from '../../data/site'
import Container from '../ui/Container'
import CountUp from '../ui/CountUp'
import Reveal from '../ui/Reveal'
import StatsBar, { type Stat } from './StatsBar'

const [yearStart, yearEnd] = SCHOOL.academicYear.split('–').map(Number)

const ITEMS: Stat[] = [
   { icon: GraduationCap, label: 'Admissions', value: SCHOOL.classes },

  {
    icon: CalendarDays,
    label: 'Academic Year',
    value: (
      <>
        <CountUp to={yearStart} /> – <CountUp to={yearEnd} />
      </>
    ),
  },
    { icon: BadgeCheck, label: 'CBSE Affiliation No.', value: <CountUp to={Number(SCHOOL.cbseAffiliation)} duration={2200} /> },
 
]

/** Home-page information bar that overlaps the bottom of the hero. */
export default function InfoBar() {
  return (
    <div className="relative z-10 -mt-12 lg:-mt-14">
      <Container>
        <Reveal delay={900}>
          <StatsBar items={ITEMS} />
        </Reveal>
      </Container>
    </div>
  )
}
