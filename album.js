// Снимки из альбома. Каждая подпись относится к определённому отпечатку.
window.familyAlbum = (function () {
  const pictures = [
    ['ALS NIN', 'alexey', 'Алексей Яковлевич Семенчинский, отец Нины.'],
    ['VAS', 'vasily', 'Василий Лаврентьевич Кочергин, отец Ольги, Алексея и Николая.'],
    ['MAR NIK ALX OLG VAS', 'maria-sons', 'Мария Семёновна Кочергина. Слева старший сын Алёша, справа младший, Коля. Так их узнали родные.'],
    ['ALX', 'alesha', 'Алёша много лет спустя. Племянник подписал портрет «Мой дядя — брат отца».'],
    ['SELI SNZK SBAI', 'elya-nina', 'Еликонида Байчикова, в семье Еля, и её дочь Нина.'],
    ['SEKA SPER SIBE', 'perovy', 'Семья Перовых. Виктор, Екатерина и их дочь Ирина.'],
    ['SEKA', 'ekaterina', 'В женщине со светлым бантом родные узнали Екатерину Перову.'],
    ['SPER', 'viktor-perov', 'Виктор Васильевич Перов. Его узнали родные.'],
    ['SALF SLID', 'alfutovy', 'Лидия и Анатолий Алфутовы. У каждого на коленях по птице.'],
    ['SSER', 'sergey', 'Сергей Алексеевич Семенчинский. Подпись в альбоме оставил его племянник.'],
    ['VIK LEN ALR', 'viktor-family', 'Виктор и Лена Кочергины. Между ними их сын Саша.'],
    ['STAN SIRI NAT', 'twins', 'Сёстры-близнецы Татьяна и Ирина Семенчинские.'],
    ['LUBA LEON ALX', 'alexey-children', 'Алексей Васильевич Кочергин с дочерью Любой и сыном Леонидом.'],
    ['SNKO SASE SORU STPO', 'zagorsk', 'Зелёный тупик в Загорске. Среди детей родные узнали Наталью и Анатолия Семенчинских, Ольгу и Татьяну Рудь.']
  ];
  const groups = [
    ['KLA VIK TAM', ['KLA','VIK','TAM'], 'Клавдия Кочергина и её дети Виктор и Тамара. Отдельные портреты из семейного древа.'],
    ['MVAS MVAW MVSA MVSB', ['MVAS','MVAW','MVSA','MVSB'], 'Василий Максимов, его жена и двое детей. Имена жены и детей мы пока не знаем.'],
    ['ANN', ['MAXA'], 'На этом портрете родные узнали Александру, сестру Анны.'],
    ['OLG', ['ALX','NIK'], 'Братья Ольги, Алексей и Николай. Фотографии самой Ольги мы пока не нашли.'],
    ['SBAI', ['SBAI','SELI','SLID','SALF','VIK','LEN'], 'Николай и Еликонида Байчиковы, Лидия и Анатолий Алфутовы, Виктор и Лена Кочергины. Отдельные портреты из древа.']
  ];
  function image(src, alt) {
    const img = document.createElement('img');
    img.loading = 'lazy';
    img.src = src;
    img.alt = alt;
    return img;
  }
  function mark(box) {
    box.querySelectorAll('.arch-p[data-pid], .st-p[data-pid]').forEach(button => {
      const p = (window.FAMILY_PEOPLE || {})[button.dataset.pid];
      if (p && p.photo && !button.querySelector('img')) button.prepend(image(p.photo,''));
    });
  }
  // Разделяем длинные биографии там, где в рассказе меняется снимок.
  const breaks = {
    ALX: ['Вместе с младшим братом', 'Как рассказал Евгений'],
    VIK: ['Вслед за семьёй', 'Умер Виктор'],
    MAR: ['Вероятно, именно'],
    OLG: ['В 1918 году'],
    NIK: ['С 1920 года'],
    NIN: ['Как и муж'],
    NAT: ['В январе 1920 года'],
    SELI: ['Вышла замуж за Николая']
  };
  function bio(box, pid, txt) {
    const figures = [];

    for (const [ids, file, caption] of pictures.concat(groups)) {
      if (!ids.split(' ').includes(pid)) continue;
      const figure = document.createElement('figure');
      figure.className = 'album-print';
      const cap = document.createElement('figcaption');
      cap.textContent = caption;
      if (Array.isArray(file)) {
        const strip = document.createElement('div');
        strip.className = 'album-strip';
        for (const id of file) {
          const p = window.FAMILY_PEOPLE[id];
          if (!p || !p.photo) continue;
          const img = image(p.photo, [p.name,p.sur].join(' '));
          img.title = img.alt;
          strip.append(img);
        }
        if (strip.children.length !== file.length) continue;
        figure.append(strip);
      } else {
        const link = document.createElement('a');
        link.href = 'album/' + file + '.jpg';
        link.target = '_blank';
        link.rel = 'noopener';
        link.append(image(link.href,caption + ' Увеличить фотографию'));
        figure.append(link);
      }
      figure.append(cap);
      figures.push(figure);
    }
    if (pid === 'VIK') figures.reverse();
    let text = String(txt);
    for (const phrase of breaks[pid] || []) text = text.replace(phrase, '\n' + phrase);
    const paragraphs = text.split(/\n+/).map(t => t.trim()).filter(Boolean);
    if (paragraphs.length === 1 && figures.length) box.append(figures.shift());
    paragraphs.forEach(t => {
      const par = document.createElement('p');
      par.className = 'p-bio-t';
      par.textContent = t;
      box.append(par);
      if (figures.length) box.append(figures.shift());
    });
    figures.forEach(f => box.append(f));
  }
  document.addEventListener('DOMContentLoaded', () => mark(document));
  return {bio, mark};
})();
