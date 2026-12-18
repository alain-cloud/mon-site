import { useEffect } from 'react'
export const labels = {
  fr: ['Mode sombre','Aperçu du CV','Toutes','Leadership et résultats commerciaux','Direction','Développement commercial','Architecture','Finances','Comparer une offre','Collez la description du poste','Compétences citées dans les deux textes','Termes absents du profil','Historique','Effacer','Précédente','Suivante','Aucun terme reconnu','Choisir une entreprise'],
  en: ['Dark mode','Preview CV','All','Leadership and business impact','Leadership','Business development','Architecture','Financial impact','Compare a job','Paste the job description','Skills mentioned in both texts','Terms absent from the profile','History','Clear','Previous','Next','No recognized terms','Choose an employer'],
  es: ['Modo oscuro','Ver CV','Todas','Liderazgo y resultados comerciales','Liderazgo','Desarrollo comercial','Arquitectura','Finanzas','Comparar oferta','Pega la descripción del puesto','Competencias en ambos textos','Términos ausentes del perfil','Historial','Borrar','Anterior','Siguiente','Sin términos reconocidos','Elegir empresa'],
  ar: ['الوضع الداكن','معاينة السيرة الذاتية','الكل','القيادة والأثر التجاري','القيادة','تطوير الأعمال','الهندسة','الأثر المالي','مقارنة عرض عمل','ألصق وصف الوظيفة','مهارات مذكورة في النصين','مصطلحات غير واردة في الملف','السجل','مسح','السابقة','التالية','لم يتم التعرف على أي مصطلح','اختر جهة العمل']
}

export function useMotion() {
  useEffect(()=>{
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    if (!window.IntersectionObserver || reduce.matches) return
    const frames = new Map()
    const observer = new IntersectionObserver(entries=>{
      for (const {target,isIntersecting} of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (!target.matches('bdi')) {
          target.classList.add('arrive')
          continue
        }
        const original = target.textContent
        const start = performance.now()
        function step(now) {
          const progress = Math.min(1,Math.max(0,(now-start)/950))
          if (progress === 1 || reduce.matches) {
            target.textContent = original
            frames.delete(target)
            return
          }
          target.textContent = original.replace(/\d+/,n=>Math.round(Number(n)*(1-(1-progress)**3)))
          frames.set(target,[requestAnimationFrame(step),original])
        }
        step(start)
      }
    })
    document.querySelectorAll('.metrics bdi, .pillars article, .job, .work-card, .section-heading').forEach(el=>observer.observe(el))
    return ()=>{
      observer.disconnect()
      for (const [el,[id,text]] of frames) { cancelAnimationFrame(id); el.textContent = text }
    }
  },[])
}
