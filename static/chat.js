console.log("chat.js loaded");

async function send() {
    const inputElement = document.querySelector('input[type="text"]');
    const userMessage = inputElement.value.trim();
    
    if (!userMessage) return;
    
    // Clear input
    inputElement.value = '';
    
    // Display user message
    displayMessage(userMessage, 'user');
    
    try {
        // Send to backend
        const response = await fetch('/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: userMessage })
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Convert \n to <br> untuk menampilkan newline
            const formattedReply = data.reply.replace(/\\n/g, '<br>');
            displayMessage(formattedReply, 'ai', true);
        } else {
            displayMessage('Error: ' + data.reply, 'ai', true);
        }
    } catch (error) {
        console.error('Error:', error);
        displayMessage('Terjadi kesalahan koneksi', 'ai', true);
    }
}

function displayMessage(message, type, isHTML = false) {
    const chatContainer = document.querySelector('[class*="flex-1 overflow-y-auto"]');
    const contentDiv = chatContainer.querySelector('div[class*="relative z-10"]');
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `flex w-full items-end gap-2 ${type === 'ai' ? '' : 'justify-end'}`;
    
    if (type === 'ai') {
        messageDiv.innerHTML = `
            <div class="size-8 shrink-0 rounded-full overflow-hidden bg-white border border-gray-200 self-start mt-1">
                <img alt="Jawara AI minimalist avatar" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuANQG3QatFjKkdSn_6CPeHaNCUTnSXdAoyf1yi_IuTLlpnc4NeBVfQZkEnH6Xe4h16aMw-5Exw28UC8As7xthsG5hHU6rn0plLcUsweN30RvEVJAw3JMo-BslQCGPHWqiaXYjWtP2xtdzBA6SkxyrWnacLEueAqacyiyqQyS5kdQOBri4p7ivkovPH-TxmZWNLhtcXYnQoL_8SJqIX-FetFGVWB2ttluWNkKnDJNjEUrAA6Rz_5gs-d3Pqc5l4CglosyoNFrPDp0Oe5"/>
            </div>
            <div class="flex flex-col gap-1 max-w-[80%] md:max-w-[60%]">
                <span class="text-[11px] text-[#5e544a] font-semibold ml-1">Jawara AI</span>
                <div class="bg-white p-3 rounded-lg rounded-tl-none shadow-sm relative text-[#111b21] border border-black/5">
                    <p class="text-[15px] leading-relaxed message-text">${isHTML ? message : escapeHtml(message)}</p>
                    <div class="flex justify-end items-center gap-1 mt-1 select-none">
                        <span class="text-[10px] text-gray-400 font-medium">${getCurrentTime()}</span>
                    </div>
                </div>
            </div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="flex flex-col gap-1 items-end max-w-[80%] md:max-w-[60%]">
                <div class="bg-primary p-3 rounded-lg rounded-tr-none shadow-sm relative text-[#052e03] border border-primary/20">
                    <p class="text-[15px] leading-relaxed font-normal message-text">${isHTML ? message : escapeHtml(message)}</p>
                    <div class="flex justify-end items-center gap-1 mt-1 select-none">
                        <span class="text-[10px] text-[#0f460a] opacity-80 font-medium">${getCurrentTime()}</span>
                        <span class="material-symbols-outlined text-[14px] text-[#0f460a]">done_all</span>
                    </div>
                </div>
            </div>
        `;
    }
    
    contentDiv.appendChild(messageDiv);
    
    // Scroll to bottom
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  console.log("=== DOMContentLoaded triggered ===");
  
  const input = document.querySelector('input[type="text"]');
  const sendBtn = document.querySelector('button.bg-primary');
  
  console.log("Input found:", !!input);
  console.log("Send button found:", !!sendBtn);
  
  if (input) {
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        console.log("Enter key pressed");
        e.preventDefault();
        send();
      }
    });
  }
  
  if (sendBtn) {
    sendBtn.addEventListener("click", (e) => {
      console.log("Send button clicked");
      e.preventDefault();
      send();
    });
  }
  
  console.log("Event listeners setup complete");
});

// Fallback - setup listeners on page load if DOMContentLoaded didn't work
window.addEventListener("load", () => {
  console.log("=== Window load event ===");
  const input = document.querySelector('input[type="text"]');
  const sendBtn = document.querySelector('button.bg-primary');
  
  if (input && !input.__listeners_setup) {
    console.log("Setting up input listeners from load event");
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        send();
      }
    });
    input.__listeners_setup = true;
  }
  
  if (sendBtn && !sendBtn.__listeners_setup) {
    console.log("Setting up button listeners from load event");
    sendBtn.addEventListener("click", (e) => {
      e.preventDefault();
      send();
    });
    sendBtn.__listeners_setup = true;
  }
});
