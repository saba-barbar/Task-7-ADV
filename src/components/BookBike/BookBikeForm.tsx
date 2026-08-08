import { FormData } from '@/data/bookingFormData';

export default function BookBikeForm() {
    return (
        <form className='bg-[#FFFFFF4D] p-5 sm:p-8 rounded-3xl'>
            {FormData.map((row, rowIndex) => (
                <div
                    key={rowIndex}
                    className='flex flex-col sm:flex-row gap-5 mb-6'
                >
                    {row.map((field) => (
                        <div
                            key={field.label}
                            className='flex flex-col flex-1' >
                            <label className='whitespace-nowrap text-base sm:text-lg text-black font-semibold mb-2'>
                                {field.label}
                            </label>

                            <input
                                type={field.type}
                                placeholder={field.placeholder}
                                className='w-full bg-white py-3 px-4 rounded-lg text-sm sm:text-base text-black font-normal'
                            />
                        </div>
                    ))}
                </div>
            ))}

            <div className='flex justify-center items-center'>
                <input
                    type='submit'
                    value='Book Now'
                    className='w-40 sm:w-50 bg-[#FA8B02] rounded-[50px] px-6 py-3 text-white text-base sm:text-xl font-semibold hover:bg-[#e07b00] transition-colors'
                />
            </div>
        </form>
    );
}
