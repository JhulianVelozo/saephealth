import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar/Sidebar';
import ActivityCard from '../../components/ActivityCard/ActivityCard';
import ActivityTabs from '../../components/ActivityTabs/ActivityTabs';
import Pagination from '../../components/Pagination/Pagination';
import { getActivities } from '../../services/activityService';
import './Activities.css';

function Activities() {
    const [activities, setActivities] = useState([]);
    const [filter, setFilter] = useState('all');
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadActivities() {
            try {
                const data = await getActivities();
                setActivities(data);
            } catch (error) {
                console.error('Erro ao buscar atividades:', error);
            } finally {
                setLoading(false);
            }
        }

        loadActivities();
    }, []);

    const filteredActivities =
        filter === 'all'
            ? activities
            : activities.filter(
                activity =>
                    activity.activity_type === filter
            );

    if (loading) {
        return <p>Carregando atividades...</p>;
    }

    return (
        <div className="activities-page">

            <Sidebar />

            <main className="activities-content">

                <div className="login-container">
                    <button>Login</button>
                </div>

                <ActivityTabs
                    selected={filter}
                    onChange={(value) => {
                        setFilter(value);
                        setPage(1);
                    }}
                />

                <section className="activity-list">
                    {filteredActivities.map(activity => (
                        <ActivityCard
                            key={activity.id}
                            activity={activity}
                        />
                    ))}
                </section>

                <Pagination
                    page={page}
                    onChange={setPage}
                />

            </main>

        </div>
    );
}

export default Activities;