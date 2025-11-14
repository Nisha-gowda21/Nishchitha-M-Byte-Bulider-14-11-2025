// app.js — handles modal open/close and actions
(function(){
  const overlay = document.getElementById('modalOverlay');
  const backdrop = document.getElementById('modalBackdrop');
  const modal = document.getElementById('modal');
  const titleEl = document.getElementById('modalTitle');
  const descEl = document.getElementById('modalDesc');
  const cancelBtn = document.getElementById('cancelBtn');
  const confirmApprove = document.getElementById('confirmApprove');
  const confirmDelete = document.getElementById('confirmDelete');
  const toast = document.getElementById('toast');

  let lastFocused = null;

  function openModal({type, id, subject}){
    lastFocused = document.activeElement;
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden','false');

    if(type === 'approve'){
      titleEl.textContent = 'Approve request';
      descEl.innerHTML = `Are you sure you want to <strong>approve</strong> the request from ${subject}?`;
      confirmApprove.style.display = '';
      confirmDelete.style.display = 'none';
      confirmApprove.dataset.targetId = id;
      confirmApprove.focus();
    } else if(type === 'delete'){
      titleEl.textContent = 'Delete request';
      descEl.innerHTML = `This action <strong>cannot</strong> be undone. Delete the request from <strong>${subject}</strong>?`;
      confirmApprove.style.display = 'none';
      confirmDelete.style.display = '';
      confirmDelete.dataset.targetId = id;
      confirmDelete.focus();
    }

    document.addEventListener('focus', trapFocus, true);
  }

  function closeModal(){
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden','true');
    document.removeEventListener('focus', trapFocus, true);
    if(lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function trapFocus(e){
    if(!overlay.contains(e.target)){
      e.stopPropagation();
      modal.focus();
    }
  }

  document.addEventListener('click', (ev)=>{
    const btn = ev.target.closest('button');
    if(!btn) return;

    if(btn.dataset.action === 'approve'){
      const id = btn.dataset.id;
      const subject = btn.closest('.item').querySelector('.title').textContent;
      openModal({type:'approve', id, subject});
    }

    if(btn.dataset.action === 'delete'){
      const id = btn.dataset.id;
      const subject = btn.closest('.item').querySelector('.title').textContent;
      openModal({type:'delete', id, subject});
    }

    if(btn.id === 'openDetails1' || btn.id === 'openDetails2'){
      alert('Open details panel — implement as needed.');
    }
  });

  confirmApprove.addEventListener('click', ()=>{
    const id = confirmApprove.dataset.targetId;
    performAction('approved', id);
    closeModal();
  });

  confirmDelete.addEventListener('click', ()=>{
    const id = confirmDelete.dataset.targetId;
    performAction('deleted', id);
    closeModal();
  });

  cancelBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape' && overlay.classList.contains('show')){
      closeModal();
    }
  });

  function performAction(action, id){
    toast.textContent = `Request ${id} ${action}.`;
    toast.classList.add('show');
    setTimeout(()=>toast.classList.remove('show'), 2600);

    const item = document.querySelector(`[data-id="${id}"]`)?.closest('.item');
    if(item){
      const badge = document.createElement('div');
      badge.className = 'muted';
      badge.style.marginLeft = '12px';
      badge.textContent = action === 'approved' ? 'Approved' : 'Deleted';
      const controls = item.querySelector('.controls');
      controls.innerHTML = '';
      controls.appendChild(badge);
    }
  }

  modal.setAttribute('tabindex','-1');
})();
