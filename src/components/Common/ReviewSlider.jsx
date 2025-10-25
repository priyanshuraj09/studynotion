import React, { useEffect, useState } from "react"
import ReactStars from "react-rating-stars-component"
// Swiper
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/free-mode"
import "swiper/css/pagination"
// Icons
import { FaStar } from "react-icons/fa"
// Modules
import { Autoplay, FreeMode, Pagination } from "swiper"
// API
import { apiConnector } from "../../services/apiConnector"
import { ratingsEndpoints } from "../../services/apis"

function ReviewSlider() {
  const [reviews, setReviews] = useState([])
  const truncateWords = 15

  useEffect(() => {
    ;(async () => {
      try {
        const { data } = await apiConnector("GET", ratingsEndpoints.REVIEWS_DETAILS_API)
        if (data?.success) setReviews(data?.data || [])
      } catch (error) {
        console.error("Error fetching reviews:", error)
      }
    })()
  }, [])

  // Handle no reviews
  if (!reviews || reviews.length === 0) {
    return (
      <div className="text-white text-center py-10">
        <p className="text-richblack-200">No reviews available yet.</p>
      </div>
    )
  }

  return (
    <div className="text-white">
      <div className="py-[50px] w-full max-w-maxContentTab lg:max-w-maxContent">
        <Swiper
          slidesPerView={Math.min(reviews.length, 4)}
          spaceBetween={25}
          loop={reviews.length > 1}
          freeMode={true}
          autoplay={
            reviews.length > 1
              ? {
                  delay: 2500,
                  disableOnInteraction: false,
                }
              : false
          }
          pagination={{ clickable: true }}
          modules={[FreeMode, Pagination, Autoplay]}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: Math.min(2, reviews.length) },
            1024: { slidesPerView: Math.min(3, reviews.length) },
            1280: { slidesPerView: Math.min(4, reviews.length) },
          }}
          className="w-full"
        >
          {reviews.map((review, i) => (
            <SwiperSlide key={i}>
              <div className="flex flex-col gap-3 bg-richblack-800 p-4 text-[14px] text-richblack-25 rounded-md min-w-[250px]">
                <div className="flex items-center gap-4">
                  <img
                    src={
                      review?.user?.image
                        ? review?.user?.image
                        : `https://api.dicebear.com/5.x/initials/svg?seed=${review?.user?.firstName} ${review?.user?.lastName}`
                    }
                    alt={`${review?.user?.firstName} ${review?.user?.lastName}`}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div className="flex flex-col">
                    <h1 className="font-semibold text-richblack-5">
                      {`${review?.user?.firstName} ${review?.user?.lastName}`}
                    </h1>
                    <h2 className="text-[12px] font-medium text-richblack-500">
                      {review?.course?.courseName}
                    </h2>
                  </div>
                </div>

                <p className="font-medium text-richblack-25 line-clamp-3">
                  {review?.review.split(" ").length > truncateWords
                    ? `${review?.review
                        .split(" ")
                        .slice(0, truncateWords)
                        .join(" ")} ...`
                    : `${review?.review}`}
                </p>

                <div className="flex items-center gap-2 mt-auto">
                  <h3 className="font-semibold text-yellow-100">
                    {review.rating.toFixed(1)}
                  </h3>
                  <ReactStars
                    count={5}
                    value={review.rating}
                    size={20}
                    edit={false}
                    activeColor="#ffd700"
                    emptyIcon={<FaStar />}
                    fullIcon={<FaStar />}
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}

export default ReviewSlider
