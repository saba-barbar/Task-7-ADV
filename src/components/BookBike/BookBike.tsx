import Image from 'next/image';
import img from '../../assets/BookBike/bikePicture.svg';
import BookBikeForm from './BookBikeForm';


function BookBike() {
    return (
        <div className='w-full bg-[#ffb47b] mt-30 lg:mt-55'>
            <div className='flex flex-col-reverse lg:flex-row justify-between items-center w-full px-3 lg:px-62.5 gap-10'>

                <div className='w-full lg:w-183.5 my-10 lg:my-15'>
                    <h3 className='text-2xl sm:text-3xl lg:text-[32px] text-center text-black font-extrabold mb-9'>
                        Book Now Bike
                    </h3>

                    <BookBikeForm/>
                </div>

                <div className='w-full hidden min-[1330px]:block max-w-183.5 justify-center'>
                    <Image
                        src={img}
                        alt='img'
                        className='w-full  max-w-125 sm:max-w-181 lg:h-135.5 mt-0 lg:mt-35 mb-0 lg:-mb-8.5 object-contain'
                    />
                </div>

            </div>
        </div>
    )
}

export default BookBike
