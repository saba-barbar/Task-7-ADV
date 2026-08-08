import AboutCards from '@/components/AboutCards/AboutCards'
import BestCompany from '@/components/BestCompany/BestCompany'
import HappyCustomers from '@/components/HappyCostumer/HappyCostumer'

import Hero from '@/components/Hero/Hero'


function about() {
    return (
        <div>
            <Hero />
            <BestCompany isPrimary={false} />
            <AboutCards/>
            <HappyCustomers/>

        </div>
    )
}

export default about
