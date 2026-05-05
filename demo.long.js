/* ===========================================
   IMR HUCK LANDING PAGE - MAIN JAVASCRIPT
   demo.long.js
   All variables and functions use snake_case.
   =========================================== */

document.addEventListener('DOMContentLoaded', function () {

    /* -----------------------------------------
       1. COOKIE CONSENT RESET
       ----------------------------------------- */
    var cookie_reset_btn = document.getElementById('cookie-reset-btn');
    if (cookie_reset_btn) {
        cookie_reset_btn.addEventListener('click', function (e) {
            e.preventDefault();
            open_cookie_box();
        });
    }

    var booking_cookie_link = document.getElementById('booking-cookie-link');
    if (booking_cookie_link) {
        booking_cookie_link.addEventListener('click', function (e) {
            e.preventDefault();
            open_cookie_box();
        });
    }

    function open_cookie_box() {
        document.cookie.split(';').forEach(function (cookie_entry) {
            document.cookie = cookie_entry
                .replace(/^ +/, '')
                .replace(/=.*/, '=;expires=' + new Date().toUTCString() + ';path=/');
        });
        localStorage.clear();
        sessionStorage.clear();
        location.reload();
    }

    /* -----------------------------------------
       2. MOBILE HAMBURGER MENU
       ----------------------------------------- */
    var mobile_menu_btn = document.getElementById('mobile-menu-btn');
    var mobile_nav_menu = document.getElementById('mobile-nav-menu');
    var mobile_menu_overlay = document.getElementById('mobile-menu-overlay');

    if (mobile_menu_btn && mobile_nav_menu && mobile_menu_overlay) {
        mobile_menu_btn.addEventListener('click', function () {
            mobile_menu_btn.classList.toggle('is-active');
            mobile_nav_menu.classList.toggle('is-active');
            mobile_menu_overlay.classList.toggle('is-active');
        });

        var nav_links = mobile_nav_menu.querySelectorAll('a');
        for (var i = 0; i < nav_links.length; i++) {
            nav_links[i].addEventListener('click', function () {
                mobile_menu_btn.classList.remove('is-active');
                mobile_nav_menu.classList.remove('is-active');
                mobile_menu_overlay.classList.remove('is-active');
            });
        }

        mobile_menu_overlay.addEventListener('click', function () {
            mobile_menu_btn.classList.remove('is-active');
            mobile_nav_menu.classList.remove('is-active');
            mobile_menu_overlay.classList.remove('is-active');
        });
    }

    /* -----------------------------------------
       3. HERO SLIDER
       ----------------------------------------- */
    var slides = document.querySelectorAll('.hero-slide');
    var btn_prev = document.getElementById('slide-prev');
    var btn_next = document.getElementById('slide-next');
    var dots_container = document.getElementById('slider-dots');
    var current_slide_index = 0;
    var slide_interval;

    if (slides.length > 0 && dots_container) {
        for (var s = 0; s < slides.length; s++) {
            var dot = document.createElement('button');
            dot.classList.add('slider-dot');
            dot.setAttribute('aria-label', 'Slide ' + (s + 1));
            if (s === 0) {
                dot.classList.add('is-active');
            }
            dot.dataset.index = s;
            dot.addEventListener('click', function () {
                go_to_slide(parseInt(this.dataset.index, 10));
            });
            dots_container.appendChild(dot);
        }

        var dots = document.querySelectorAll('.slider-dot');
        var slide_videos = document.querySelectorAll('.hero-slide .slide-video');

        function sync_slide_videos() {
            for (var v = 0; v < slide_videos.length; v++) {
                var slide_video = slide_videos[v];
                var parent_slide = slide_video.closest('.hero-slide');
                if (parent_slide && parent_slide.classList.contains('is-active')) {
                    slide_video.play().catch(function () {});
                } else {
                    slide_video.pause();
                }
            }
        }

        function update_slider_ui() {
            for (var j = 0; j < slides.length; j++) {
                slides[j].classList.remove('is-active');
            }
            for (var k = 0; k < dots.length; k++) {
                dots[k].classList.remove('is-active');
            }
            slides[current_slide_index].classList.add('is-active');
            dots[current_slide_index].classList.add('is-active');
            sync_slide_videos();
        }

        function next_slide() {
            current_slide_index = (current_slide_index + 1) % slides.length;
            update_slider_ui();
        }

        function prev_slide() {
            current_slide_index = (current_slide_index - 1 + slides.length) % slides.length;
            update_slider_ui();
        }

        function go_to_slide(index) {
            current_slide_index = index;
            update_slider_ui();
            reset_autoplay();
        }

        function start_autoplay() {
            slide_interval = setInterval(next_slide, 6000);
        }

        function stop_autoplay() {
            clearInterval(slide_interval);
        }

        function reset_autoplay() {
            stop_autoplay();
            start_autoplay();
        }

        if (btn_next) {
            btn_next.addEventListener('click', function () {
                next_slide();
                reset_autoplay();
            });
        }

        if (btn_prev) {
            btn_prev.addEventListener('click', function () {
                prev_slide();
                reset_autoplay();
            });
        }

        var hero_section = document.getElementById('hero');
        if (hero_section) {
            hero_section.addEventListener('mouseenter', stop_autoplay);
            hero_section.addEventListener('mouseleave', start_autoplay);
        }

        start_autoplay();
        sync_slide_videos();
    }

    /* -----------------------------------------
       4. BEFORE / AFTER SLIDER (CLIP-PATH)
       ----------------------------------------- */
    var ba_containers = document.querySelectorAll('.ba-container');

    for (var b = 0; b < ba_containers.length; b++) {
        init_ba_slider(ba_containers[b]);
    }

    function init_ba_slider(container) {
        var is_dragging = false;
        var before_layer = container.querySelector('.ba-before');
        var handle = container.querySelector('.ba-slider-handle');

        if (!before_layer || !handle) return;

        function handle_move(e) {
            if (!is_dragging) return;

            var rect = container.getBoundingClientRect();
            var x;

            if (e.type === 'touchmove') {
                x = e.touches[0].clientX - rect.left;
            } else {
                x = e.clientX - rect.left;
            }

            var percent = (x / rect.width) * 100;
            if (percent < 0) percent = 0;
            if (percent > 100) percent = 100;

            handle.style.left = percent + '%';
            var right_trim = 100 - percent;
            before_layer.style.clipPath = 'inset(0 ' + right_trim + '% 0 0)';
        }

        container.addEventListener('mousedown', function (e) {
            e.preventDefault();
            is_dragging = true;
        });
        container.addEventListener('touchstart', function () {
            is_dragging = true;
        }, { passive: true });

        window.addEventListener('mouseup', function () {
            is_dragging = false;
        });
        window.addEventListener('touchend', function () {
            is_dragging = false;
        });

        window.addEventListener('mousemove', handle_move);
        window.addEventListener('touchmove', handle_move, { passive: true });
    }

    /* -----------------------------------------
       5. NEWS SLIDER
       ----------------------------------------- */
    var news_slider = document.getElementById('news-slider');
    if (news_slider) {
        var news_wrapper = document.getElementById('news-wrapper');
        var news_prev = document.getElementById('news-prev');
        var news_next = document.getElementById('news-next');
        var original_cards = Array.prototype.slice.call(news_wrapper.children);
        var cards_per_view = get_cards_per_view();
        var current_news_index = cards_per_view;
        var news_card_gap = 24;
        var news_auto_interval;

        for (var c = original_cards.length - cards_per_view; c < original_cards.length; c++) {
            news_wrapper.insertBefore(original_cards[c].cloneNode(true), news_wrapper.firstChild);
        }
        for (var o = 0; o < cards_per_view; o++) {
            news_wrapper.appendChild(original_cards[o].cloneNode(true));
        }

        var all_news_cards = news_wrapper.querySelectorAll('.news-card');

        function get_cards_per_view() {
            if (window.innerWidth <= 767) return 1;
            if (window.innerWidth <= 991) return 2;
            return 3;
        }

        function get_card_width() {
            var sample_card = news_wrapper.querySelector('.news-card');
            if (!sample_card) return 0;
            return sample_card.getBoundingClientRect().width + news_card_gap;
        }

        function update_news_position(with_transition) {
            if (with_transition === false) {
                news_wrapper.style.transition = 'none';
            } else {
                news_wrapper.style.transition = 'transform 0.45s ease';
            }
            news_wrapper.style.transform = 'translateX(-' + (get_card_width() * current_news_index) + 'px)';
        }

        function move_news(direction) {
            current_news_index += direction;
            update_news_position(true);
        }

        function start_news_autoplay() {
            news_auto_interval = setInterval(function () {
                move_news(1);
            }, 5000);
        }

        function stop_news_autoplay() {
            clearInterval(news_auto_interval);
        }

        if (news_prev) {
            news_prev.addEventListener('click', function () {
                stop_news_autoplay();
                move_news(-1);
                start_news_autoplay();
            });
        }

        if (news_next) {
            news_next.addEventListener('click', function () {
                stop_news_autoplay();
                move_news(1);
                start_news_autoplay();
            });
        }

        news_wrapper.addEventListener('transitionend', function () {
            var real_length = original_cards.length;
            cards_per_view = get_cards_per_view();

            if (current_news_index >= real_length + cards_per_view) {
                current_news_index = cards_per_view;
                update_news_position(false);
            }

            if (current_news_index < cards_per_view) {
                current_news_index = real_length + cards_per_view - 1;
                update_news_position(false);
            }
        });

        window.addEventListener('resize', function () {
            cards_per_view = get_cards_per_view();
            update_news_position(false);
        });

        news_slider.addEventListener('mouseenter', stop_news_autoplay);
        news_slider.addEventListener('mouseleave', start_news_autoplay);

        update_news_position(false);
        start_news_autoplay();
    }

    /* -----------------------------------------
       6. BOOKING CALENDAR (CALENDLY CLONE)
       ----------------------------------------- */
    var cal_month_year = document.getElementById('cal-month-year');
    var cal_grid = document.querySelector('.cal-grid');
    var btn_cal_prev = document.getElementById('cal-prev');
    var btn_cal_next = document.getElementById('cal-next');
    var time_slots_container = document.getElementById('time-slots-container');
    var time_slots_div = document.getElementById('time-slots');
    var time_more_btn = document.getElementById('time-more-btn');

    var view_datetime = document.getElementById('cal-view-datetime');
    var view_form = document.getElementById('cal-view-form');
    var btn_back = document.getElementById('cal-btn-back');

    var input_date = document.getElementById('input-date');
    var input_time = document.getElementById('input-time');

    if (cal_grid && cal_month_year) {
        var current_cal_date = new Date();
        current_cal_date.setDate(1);
        var show_all_time_slots = false;

        var month_names = [
            'Januar', 'Februar', 'März', 'April',
            'Mai', 'Juni', 'Juli', 'August',
            'September', 'Oktober', 'November', 'Dezember'
        ];

        function update_time_toggle() {
            if (!time_more_btn || !time_slots_div) return;

            var hidden_slots = time_slots_div.querySelectorAll('.time-btn.is-hidden');
            if (hidden_slots.length > 0 || show_all_time_slots) {
                time_more_btn.classList.add('is-visible');
                time_more_btn.textContent = show_all_time_slots ? 'Weniger anzeigen' : 'Mehr anzeigen';
            } else {
                time_more_btn.classList.remove('is-visible');
            }
        }

        function render_time_slots(times) {
            if (!time_slots_div) return;

            time_slots_div.innerHTML = '';
            show_all_time_slots = false;

            for (var t = 0; t < times.length; t++) {
                var t_el = document.createElement('button');
                t_el.classList.add('time-btn');
                if (t >= 6) {
                    t_el.classList.add('is-hidden');
                }
                t_el.textContent = times[t];
                t_el.dataset.time = times[t];
                t_el.addEventListener('click', function () {
                    select_time(this.dataset.time);
                });
                time_slots_div.appendChild(t_el);
            }

            update_time_toggle();
        }

        function render_calendar() {
            var headers = cal_grid.querySelectorAll('.cal-day-header');
            cal_grid.innerHTML = '';
            for (var h = 0; h < headers.length; h++) {
                cal_grid.appendChild(headers[h]);
            }

            var month = current_cal_date.getMonth();
            var year = current_cal_date.getFullYear();
            cal_month_year.textContent = month_names[month] + ' ' + year;

            var first_day = new Date(year, month, 1).getDay();
            var days_in_month = new Date(year, month + 1, 0).getDate();
            var empty_slots = first_day === 0 ? 6 : first_day - 1;

            var today = new Date();
            today.setHours(0, 0, 0, 0);

            for (var e = 0; e < empty_slots; e++) {
                cal_grid.appendChild(document.createElement('div'));
            }

            for (var d = 1; d <= days_in_month; d++) {
                var day_cell = document.createElement('button');
                day_cell.classList.add('cal-date-btn');
                day_cell.textContent = d;

                var cell_date = new Date(year, month, d);

                if (cell_date.getTime() === today.getTime()) {
                    day_cell.classList.add('is-today');
                }

                if (cell_date < today || cell_date.getDay() === 0) {
                    day_cell.classList.add('is-disabled');
                } else {
                    day_cell.dataset.year = year;
                    day_cell.dataset.month = month;
                    day_cell.dataset.day = d;
                    day_cell.addEventListener('click', function () {
                        var sel_date = new Date(
                            parseInt(this.dataset.year, 10),
                            parseInt(this.dataset.month, 10),
                            parseInt(this.dataset.day, 10)
                        );
                        select_date(sel_date, this);
                    });
                }

                cal_grid.appendChild(day_cell);
            }
        }

        function select_date(date, cell) {
            var all_date_btns = document.querySelectorAll('.cal-date-btn');
            for (var r = 0; r < all_date_btns.length; r++) {
                all_date_btns[r].classList.remove('is-active');
            }
            cell.classList.add('is-active');

            var yyyy = date.getFullYear();
            var mm = String(date.getMonth() + 1).padStart(2, '0');
            var dd = String(date.getDate()).padStart(2, '0');

            if (input_date) {
                input_date.value = yyyy + '-' + mm + '-' + dd;
            }

            var times = build_time_slots(date);
            render_time_slots(times);

            if (time_slots_container) {
                time_slots_container.style.display = 'block';
            }

            if (view_datetime) {
                view_datetime.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }

        function build_time_slots(date) {
            var start_hour = 8;
            var end_hour = date.getDay() === 6 ? 14 : 18;
            var slots = [];

            for (var hour = start_hour; hour < end_hour; hour++) {
                slots.push(String(hour).padStart(2, '0') + ':00');
                slots.push(String(hour).padStart(2, '0') + ':30');
            }

            return slots;
        }

        function select_time(time) {
            if (input_time) {
                input_time.value = time;
            }

            var all_time_btns = document.querySelectorAll('.time-btn');
            for (var t = 0; t < all_time_btns.length; t++) {
                all_time_btns[t].classList.remove('is-active');
                if (all_time_btns[t].dataset.time === time) {
                    all_time_btns[t].classList.add('is-active');
                }
            }

            if (view_datetime) {
                view_datetime.style.display = 'none';
            }
            if (view_form) {
                view_form.classList.add('is-active');
            }
        }

        if (btn_back) {
            btn_back.addEventListener('click', function () {
                if (view_form) {
                    view_form.classList.remove('is-active');
                }
                if (view_datetime) {
                    view_datetime.style.display = 'block';
                }
            });
        }

        if (time_more_btn) {
            time_more_btn.addEventListener('click', function () {
                show_all_time_slots = !show_all_time_slots;

                var hidden_slots = time_slots_div.querySelectorAll('.time-btn');
                for (var i = 0; i < hidden_slots.length; i++) {
                    if (i >= 6) {
                        hidden_slots[i].classList.toggle('is-hidden', !show_all_time_slots);
                    }
                }

                update_time_toggle();
            });
        }

        if (btn_cal_prev) {
            btn_cal_prev.addEventListener('click', function () {
                current_cal_date.setMonth(current_cal_date.getMonth() - 1);
                render_calendar();
            });
        }

        if (btn_cal_next) {
            btn_cal_next.addEventListener('click', function () {
                current_cal_date.setMonth(current_cal_date.getMonth() + 1);
                render_calendar();
            });
        }

        render_calendar();
    }

    /* -----------------------------------------
       7. CONTACT FORM (MOCK SUBMISSION)
       ----------------------------------------- */
    var contact_form = document.getElementById('contact-form');
    var form_feedback = document.getElementById('form-feedback');

    if (contact_form) {
        contact_form.addEventListener('submit', function (e) {
            e.preventDefault();

            var name_field = contact_form.querySelector('[name="name"]');
            var email_field = contact_form.querySelector('[name="email"]');
            var phone_field = contact_form.querySelector('[name="phone"]');
            var submit_btn = contact_form.querySelector('button[type="submit"]');

            if (!name_field.value.trim() || !email_field.value.trim() || !phone_field.value.trim() || !input_date.value || !input_time.value) {
                if (form_feedback) {
                    form_feedback.className = 'form-feedback error';
                    form_feedback.textContent = 'Bitte wählen Sie Datum und Uhrzeit und füllen Sie alle Pflichtfelder aus.';
                }
                return;
            }

            if (submit_btn) {
                submit_btn.disabled = true;
                submit_btn.textContent = 'Wird gesendet...';
            }

            fetch(contact_form.getAttribute('action') || 'submit-booking.php', {
                method: 'POST',
                body: new FormData(contact_form)
            })
                .then(function (response) {
                    return response.json();
                })
                .then(function (result) {
                    if (!result.success) {
                        throw new Error(result.error || 'Die Anfrage konnte nicht gesendet werden.');
                    }

                    if (form_feedback) {
                        form_feedback.className = 'form-feedback success';
                        form_feedback.textContent = 'Vielen Dank! Ihre Anfrage wurde erfolgreich übermittelt. Wir melden uns in Kürze bei Ihnen.';
                    }
                    contact_form.reset();

                    setTimeout(function () {
                        if (form_feedback) {
                            form_feedback.style.display = 'none';
                            form_feedback.className = 'form-feedback';
                        }
                        if (view_form) {
                            view_form.classList.remove('is-active');
                        }
                        if (view_datetime) {
                            view_datetime.style.display = 'block';
                        }
                        if (time_slots_container) {
                            time_slots_container.style.display = 'none';
                        }
                        if (time_more_btn) {
                            time_more_btn.classList.remove('is-visible');
                        }
                        var all_date_btns = document.querySelectorAll('.cal-date-btn');
                        for (var r = 0; r < all_date_btns.length; r++) {
                            all_date_btns[r].classList.remove('is-active');
                        }
                        var all_time_btns = document.querySelectorAll('.time-btn');
                        for (var t = 0; t < all_time_btns.length; t++) {
                            all_time_btns[t].classList.remove('is-active');
                        }
                    }, 4000);
                })
                .catch(function (error) {
                    if (form_feedback) {
                        form_feedback.className = 'form-feedback error';
                        form_feedback.textContent = error.message || 'Die Anfrage konnte nicht gesendet werden.';
                    }
                })
                .finally(function () {
                    if (submit_btn) {
                        submit_btn.disabled = false;
                        submit_btn.textContent = 'Termin verbindlich anfragen';
                    }
                });
        });
    }

});
