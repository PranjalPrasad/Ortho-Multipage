// assets/js/header.js

// Mobile Menu Toggle
function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu) mobileMenu.classList.toggle('active');
}

// ==================== BOOK APPOINTMENT MODAL ====================

function openBookModal() {
  // Remove any existing modal first
  const existing = document.getElementById('apptModal');
  if (existing) existing.remove();

  const modalHTML = `
    <div class="modal-bd on" id="apptModal">
      <div class="modal-box">
        <div class="m-hdr">
          <h2>📅 Book an Appointment</h2>
          <p>CityOrtho - Advanced Orthopedic Care, Pune</p>
          <button class="m-close" id="closeModalBtn">✕</button>
        </div>

        <div class="asteps">
          <div class="as active" data-s="1"><span>1</span> Service</div>
          <div class="asdiv"></div>
          <div class="as" data-s="2"><span>2</span> Doctor</div>
          <div class="asdiv"></div>
          <div class="as" data-s="3"><span>3</span> Schedule</div>
          <div class="asdiv"></div>
          <div class="as" data-s="4"><span>4</span> Details</div>
        </div>

        <div class="m-body">
          <!-- Step 1 -->
          <div class="ap on" id="step1">
            <h3 class="apt">Select Specialty</h3>
            <p class="aps">Choose the service you need</p>
            <div class="sgrid">
              <label class="sc"><input type="radio" name="srv" value="Knee Replacement"><div class="sci"><span class="sic">🦵</span><span class="snm">Knee Replacement</span></div></label>
              <label class="sc"><input type="radio" name="srv" value="Hip Replacement"><div class="sci"><span class="sic">🦴</span><span class="snm">Hip Replacement</span></div></label>
              <label class="sc"><input type="radio" name="srv" value="Spine & Back Pain"><div class="sci"><span class="sic">🌀</span><span class="snm">Spine & Back Pain</span></div></label>
              <label class="sc"><input type="radio" name="srv" value="Shoulder Injury"><div class="sci"><span class="sic">💪</span><span class="snm">Shoulder Injury</span></div></label>
              <label class="sc"><input type="radio" name="srv" value="Fracture & Trauma"><div class="sci"><span class="sic">🩹</span><span class="snm">Fracture & Trauma</span></div></label>
              <label class="sc"><input type="radio" name="srv" value="Sports Injury"><div class="sci"><span class="sic">🏃</span><span class="snm">Sports Injury</span></div></label>
            </div>
            <div class="anav">
              <button class="btn btn-p" onclick="window.nextStep(1)">Next →</button>
            </div>
          </div>

          <!-- Step 2 -->
          <div class="ap" id="step2">
            <h3 class="apt">Choose Doctor</h3>
            <p class="aps">Select your preferred specialist</p>
            <div class="dlist">
              <label class="dc"><input type="radio" name="doc" value="Dr. Rahul Sharma"><div class="dci"><div class="dav">RS</div><div><span class="dname">Dr. Rahul Sharma</span><span class="dspec">Joint Replacement</span></div></div></label>
              <label class="dc"><input type="radio" name="doc" value="Dr. Anjali Patel"><div class="dci"><div class="dav">AP</div><div><span class="dname">Dr. Anjali Patel</span><span class="dspec">Spine Surgery</span></div></div></label>
              <label class="dc"><input type="radio" name="doc" value="Dr. Vijay Desai"><div class="dci"><div class="dav">VD</div><div><span class="dname">Dr. Vijay Desai</span><span class="dspec">Sports Medicine</span></div></div></label>
            </div>
            <div class="anav">
              <button class="btn btn-o" onclick="window.prevStep(2)">← Back</button>
              <button class="btn btn-p" onclick="window.nextStep(2)">Next →</button>
            </div>
          </div>

          <!-- Step 3 -->
          <div class="ap" id="step3">
            <h3 class="apt">Schedule</h3>
            <p class="aps">Choose date and time slot</p>
            <div class="fg"><label class="fl">Preferred Date</label><input type="date" class="fi" id="apptDate"></div>
            <div class="fg"><label class="fl">Branch</label>
              <select class="fi" id="apptBranch">
                <option value="">Select Branch</option>
                <option>FC Road Main Centre</option>
                <option>Aundh Branch</option>
                <option>Kothrud Branch</option>
                <option>Hadapsar Branch</option>
              </select>
            </div>
            <div class="anav">
              <button class="btn btn-o" onclick="window.prevStep(3)">← Back</button>
              <button class="btn btn-p" onclick="window.nextStep(3)">Next →</button>
            </div>
          </div>

          <!-- Step 4 -->
          <div class="ap" id="step4">
            <h3 class="apt">Your Details</h3>
            <p class="aps">We'll confirm via call / WhatsApp</p>
            <div class="fg"><label class="fl">Full Name *</label><input type="text" class="fi" id="apptName" placeholder="Enter your name"></div>
            <div class="fg"><label class="fl">Mobile Number *</label><input type="tel" class="fi" id="apptPhone" placeholder="+91 98765 43210"></div>
            <div class="anav">
              <button class="btn btn-o" onclick="window.prevStep(4)">← Back</button>
              <button class="btn btn-g" onclick="window.submitBooking()">Confirm Booking</button>
            </div>
          </div>

          <!-- Success -->
          <div class="ap" id="stepOk">
            <div class="succ">
              <span class="sib">✅</span>
              <h3>Appointment Requested Successfully!</h3>
              <p>Our team will confirm your slot within 30 minutes via WhatsApp / Call.</p>
              <div class="sref">Reference ID: <strong id="refNo">OC-XXXXXX</strong></div>
              <button class="btn btn-p" onclick="window.closeBookModal()">Done</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  
  // Set minimum date to today
  const dateInput = document.getElementById('apptDate');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
  
  // Add close button event listener
  const closeBtn = document.getElementById('closeModalBtn');
  if (closeBtn) {
    closeBtn.onclick = function() {
      window.closeBookModal();
    };
  }
  
  // Add click outside to close
  const modalBg = document.getElementById('apptModal');
  if (modalBg) {
    modalBg.onclick = function(e) {
      if (e.target === modalBg) {
        window.closeBookModal();
      }
    };
  }
}

function closeBookModal() {
  const modal = document.getElementById('apptModal');
  if (modal) modal.remove();
}

// Step navigation
function nextStep(n) {
  const current = document.querySelector('.ap.on');
  if (current) current.classList.remove('on');
  
  const nextStepEl = document.getElementById('step' + (n + 1));
  if (nextStepEl) nextStepEl.classList.add('on');
  
  // Update progress steps
  updateProgressSteps(n + 1);
}

function prevStep(n) {
  const current = document.querySelector('.ap.on');
  if (current) current.classList.remove('on');
  
  const prevStepEl = document.getElementById('step' + (n - 1));
  if (prevStepEl) prevStepEl.classList.add('on');
  
  // Update progress steps
  updateProgressSteps(n - 1);
}

function updateProgressSteps(step) {
  const steps = document.querySelectorAll('.as');
  steps.forEach((s, index) => {
    if (index + 1 <= step) {
      s.classList.add('active');
    } else {
      s.classList.remove('active');
    }
  });
}

function submitBooking() {
  const name = document.getElementById('apptName') ? document.getElementById('apptName').value.trim() : '';
  const phone = document.getElementById('apptPhone') ? document.getElementById('apptPhone').value.trim() : '';
  
  // Get selected service
  const selectedService = document.querySelector('input[name="srv"]:checked');
  const service = selectedService ? selectedService.value : 'Not selected';
  
  // Get selected doctor
  const selectedDoctor = document.querySelector('input[name="doc"]:checked');
  const doctor = selectedDoctor ? selectedDoctor.value : 'Not selected';
  
  // Get date and branch
  const date = document.getElementById('apptDate') ? document.getElementById('apptDate').value : '';
  const branch = document.getElementById('apptBranch') ? document.getElementById('apptBranch').value : '';

  if (!name || !phone) {
    alert("Please enter your name and mobile number");
    return;
  }
  
  if (!date) {
    alert("Please select a preferred date");
    return;
  }
  
  if (!branch) {
    alert("Please select a branch");
    return;
  }

  // Here you would typically send this data to your backend
  console.log('Booking Details:', { name, phone, service, doctor, date, branch });

  document.querySelectorAll('.ap').forEach(p => p.classList.remove('on'));
  const successStep = document.getElementById('stepOk');
  if (successStep) successStep.classList.add('on');
  
  const refNo = document.getElementById('refNo');
  if (refNo) refNo.textContent = 'OC-' + Math.floor(100000 + Math.random() * 900000);
  
  // Update progress to show completion
  updateProgressSteps(5);
}

// Make functions globally available
window.toggleMobileMenu = toggleMobileMenu;
window.openBookModal = openBookModal;
window.closeBookModal = closeBookModal;
window.nextStep = nextStep;
window.prevStep = prevStep;
window.submitBooking = submitBooking;