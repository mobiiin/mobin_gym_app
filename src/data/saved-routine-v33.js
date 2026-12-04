// Add the requested plan once per device, preserving existing routines and the active session.
(function(){
 ensureExtraState();
 if(state.addedStrengthCardio7)return;
 const template=ForgeRoutineTemplates.templates.find(t=>t.id==='strength-cardio-7');if(!template)return;
 const old=state;
 const exists=state.routines.some(r=>r.id==='forge-strength-cardio-7'||r.name===template.name);
 state={...state,addedStrengthCardio7:true,routines:exists?state.routines:[...state.routines,{id:'forge-strength-cardio-7',name:template.name,days:ForgeRoutineTemplates.instantiate(template)}]};
 try{save()}catch(e){state=old;return}
 render();
})();
