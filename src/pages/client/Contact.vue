<template>
    <div class="container my-5">
        <h2 class="fw-bold text-uppercase mb-4 text-center">Liên hệ với chúng tôi</h2>

        <div class="row justify-content-center align-items-start">
            <!-- 📝 Form liên hệ -->
            <div class="col-md-6 mb-4 mb-md-0">
                <form class="shadow-sm p-4 rounded-4 bg-light">
                    <div class="mb-3">
                        <label class="form-label fw-semibold">Họ tên</label>
                        <input type="text" class="form-control" placeholder="Nhập họ tên của bạn" required />
                    </div>

                    <div class="mb-3">
                        <label class="form-label fw-semibold">Email</label>
                        <input type="email" class="form-control" placeholder="Nhập email" required />
                    </div>

                    <div class="mb-3">
                        <label class="form-label fw-semibold">Nội dung</label>
                        <textarea class="form-control" rows="4" placeholder="Nhập nội dung liên hệ..."
                            required></textarea>
                    </div>

                    <button type="submit" class="btn btn-dark w-100 fw-semibold">Gửi liên hệ</button>
                </form>
            </div>

            <!-- 🗺️ Google Map -->
            <div class="col-md-6">
                <div class="map-container shadow-sm rounded-4 overflow-hidden">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4808514028583!2d106.6992089758982!3d10.775843589370378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f3e42b9a6af%3A0xb3da302c2cb0e00a!2zMTIzIEzDqiBM4bujaSwgUXXhuq1uIDEsIFRow6BuaCBwaOG7kSBI4buNYyBNaW5oLCBUUC5IQ00!5e0!3m2!1svi!2s!4v1731042242760!5m2!1svi!2s"
                        width="100%" height="400" style="border: 0" allowfullscreen="" loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup></script>
