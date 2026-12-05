<script>
    const ZODIAC = ['猪','狗','鸡','猴','羊','马','蛇','龙','兔','虎','牛','鼠'];
    const TI = ['一','二','三','四','五','六','七','八','九'];

    const getConfig = () => ({
        pm_n: parseInt(document.getElementById('pmSelect').value),
        offset: parseInt(document.getElementById('offsetSelect').value)
    });
    // 平码禁三肖
    const getThreeZodiac = (startZodiac, offset) => {
        const idx = ZODIAC.indexOf(startZodiac);
        const wrap = n => (n + 12) % 12;
        return [
            ZODIAC[wrap(idx + offset)],
            ZODIAC[wrap(idx + offset + 1)],
            ZODIAC[wrap(idx + offset - 1)]
        ];
    };
    // 三期必开四肖
    const getFourFixed = (seven, except_sxs) => {
        let sxls = ["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"];
        except_sxs.forEach(e => {
            let index = sxls.indexOf(e);
            if (index !== -1) sxls.splice(index, 1);
        });
        let n1 = sxls[Math.abs(seven[0]-seven[1]) % sxls.length];
        sxls.splice(sxls.indexOf(n1),1);
        let n2 = sxls[Math.abs(seven[2]-seven[3]) % sxls.length];
        sxls.splice(sxls.indexOf(n2),1);
        let n3 = sxls[Math.abs(seven[3]-seven[4]) % sxls.length];
        sxls.splice(sxls.indexOf(n3),1);
        let n4 = sxls[Math.abs(seven[5]-seven[6]) % sxls.length];
        return [n1,n2,n3,n4];
    };

    let loading = false;
    const render = async () => {
        if (loading) return;
        loading = true;

        const content1 = document.getElementById('yc1');
        const content2 = document.getElementById('yc2');
        content1.innerHTML = '<div class="loading">正在加载数据，请稍后…</div>';
        content2.innerHTML = '<div class="loading">正在加载数据，请稍后…</div>';

        try {
            const res = await fetch('https://ls.48kjj.com:1888/kj?s=50');
            if (!res.ok) throw new Error('网络错误');
            const { data = [] } = await res.json();

            if (data.length === 0) throw new Error('暂无数据');

            const sorted = data;
            const latest = sorted[0];
            const nextQi = latest.nqi || String(Number(latest.qishu) + 1).padStart(3, '0');

            const { pm_n, offset } = getConfig();

            // ============ 平码禁三肖 ============
            const p1sx = latest.shengxiao.split(',')[pm_n - 1];
            const predictThree = getThreeZodiac(p1sx, offset);

            let html1 = `
                <div class="item predict">
                    ${nextQi}期:
                    <span class="num">00-00-00-00-00-00</span>
                    平${TI[pm_n-1]}${offset>=0?'+' : ''}${offset}= 
                    <span class="special">${predictThree.join('')}</span>
                    开??
                </div>`;

            sorted.slice(0, 9).forEach((item, i) => {
                const nums = item.num.split(',').slice(0, 6).map(n => n.padStart(2, '0'));
                nums[pm_n - 1] = `<font color="red">${nums[pm_n - 1]}</font>`;
                const teNum = item.num.split(',')[6].padStart(2, '0');
                const teSx = item.shengxiao.split(',')[6];

                let three = ['','',''];
                let mark = '';
                if (i < sorted.length - 1) {
                    const prevP1sx = sorted[i + 1].shengxiao.split(',')[pm_n - 1];
                    three = getThreeZodiac(prevP1sx, offset);
                    const hit = three.includes(teSx);
                    mark = hit ? '<span class="miss">×</span>' : '<span class="hit">√</span>';
                }

                html1 += `
                    <div class="item">
                        ${item.qishu.padStart(3,'0')}期:
                        <span class="num">${nums.join('-')}</span>
                        平${TI[pm_n-1]}${offset>=0?'+' : ''}${offset}=
                         <span class="special">${three.join('')}</span> 
                        开${teNum}${teSx}${mark}
                    </div>`;
            });
            content1.innerHTML = html1;
            // ============ 三期必开四肖 ============
            let groupOffset = nextQi % 3;
            if (groupOffset === 0) groupOffset = 3;

            const baseItem = sorted[groupOffset-1];
            const baseNums = baseItem.num.split(',').map(n => +n.trim());
            const except_sxs = [
                sorted[groupOffset - 1].shengxiao.split(',')[6],
                sorted[groupOffset].shengxiao.split(',')[6],
                sorted[groupOffset + 1].shengxiao.split(',')[6]
            ];

            const fourZodiac = getFourFixed(baseNums, except_sxs);

            if(groupOffset==1){
                groupOffset = "1 itemshow"
            }

            let html2 = `<div class="item item${groupOffset}">
                ${nextQi}期:
                必开→${fourZodiac.map(s=>`<span class="zodiac">${s}</span>`).join('')}
                <span style="color:#fa8c16"> 开：？？</span>
